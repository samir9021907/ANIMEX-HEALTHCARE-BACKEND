import { pool, isDatabaseConnected } from '../config/db';
import { generateToken } from '../utils/jwt.util';
import { AppError } from '../utils/app-error.util';
import { hashPassword, verifyPassword } from '../utils/password.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';
import { UserRole, getPermissionsForRole } from '../utils/rbac.util';

export interface StoredCustomerUser {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  district: string;
  role: UserRole;
  passwordHash: string;
  avatarUrl: string;
  createdAt: string;
}

export type SafeCustomerUser = Omit<StoredCustomerUser, 'passwordHash'> & {
  permissions: string[];
};

const CUSTOMER_STORE_KEY = 'customer_users';

const normalizePhone = (value: string): string => {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
};

const sanitizeCustomer = (u: StoredCustomerUser): SafeCustomerUser => ({
  id: u.id,
  fullName: u.fullName,
  phone: u.phone,
  email: u.email || '',
  district: u.district || '',
  role: 'CUSTOMER',
  permissions: getPermissionsForRole('CUSTOMER'),
  avatarUrl: u.avatarUrl || '',
  createdAt: u.createdAt,
});

const mapRow = (r: any): StoredCustomerUser => ({
  id: r.id,
  fullName: r.full_name,
  phone: r.phone,
  email: r.email || '',
  district: r.district || '',
  role: 'CUSTOMER',
  passwordHash: r.password_hash,
  avatarUrl: r.avatar_url || '',
  createdAt: r.created_at ? new Date(r.created_at).toISOString().split('T')[0] : '',
});

const issueCustomerToken = (user: SafeCustomerUser): string => {
  return generateToken({
    id: user.id,
    name: user.fullName,
    email: user.email,
    phone: user.phone,
    role: 'CUSTOMER',
    permissions: getPermissionsForRole('CUSTOMER'),
    isOwner: false,
    allowedTabs: [],
    accountType: 'CUSTOMER',
  });
};

class CustomerAuthService {
  private async getAllCustomers(): Promise<StoredCustomerUser[]> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM customer_users ORDER BY created_at DESC');
        if (res.rows) {
          return res.rows.map(mapRow);
        }
      } catch (err: any) {
        console.warn('Customer users DB read fallback:', err.message);
      }
    }
    return getLocalCollection<StoredCustomerUser[]>(CUSTOMER_STORE_KEY, []);
  }

  async register(payload: {
    fullName?: string;
    name?: string;
    phone?: string;
    email?: string;
    district?: string;
    role?: string;
    password?: string;
    avatarUrl?: string;
  }) {
    const fullName = String(payload.fullName || payload.name || '').trim();
    const phone = normalizePhone(payload.phone || '');
    const email = String(payload.email || '').trim().toLowerCase();
    const district = String(payload.district || '').trim();
    const role: UserRole = 'CUSTOMER';
    const password = String(payload.password || '').trim();
    const avatarUrl = String(payload.avatarUrl || '').trim();

    if (!fullName || fullName.length < 2) {
      throw new AppError('Full name (min 2 characters) is required.', 400);
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      throw new AppError('Valid 10-digit mobile number is required.', 400);
    }
    if (password.length < 4) {
      throw new AppError('Password must be at least 4 characters.', 400);
    }

    const existing = await this.getAllCustomers();
    if (existing.some((u) => normalizePhone(u.phone) === phone)) {
      throw new AppError('An account with this mobile number already exists.', 409);
    }
    if (email && existing.some((u) => u.email && u.email.toLowerCase() === email)) {
      throw new AppError('An account with this email address already exists.', 409);
    }

    const newCustomer: StoredCustomerUser = {
      id: `cust-${Date.now()}`,
      fullName,
      phone,
      email,
      district,
      role,
      passwordHash: hashPassword(password),
      avatarUrl,
      createdAt: new Date().toISOString().split('T')[0],
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO customer_users (id, full_name, phone, email, district, role, password_hash, avatar_url)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
          [
            newCustomer.id,
            newCustomer.fullName,
            newCustomer.phone,
            newCustomer.email,
            newCustomer.district,
            newCustomer.role,
            newCustomer.passwordHash,
            newCustomer.avatarUrl,
          ]
        );
      } catch (err: any) {
        console.warn('Customer DB insert fallback:', err.message);
      }
    }

    const localList = getLocalCollection<StoredCustomerUser[]>(CUSTOMER_STORE_KEY, []);
    setLocalCollection(CUSTOMER_STORE_KEY, [newCustomer, ...localList.filter((u) => u.id !== newCustomer.id)]);

    const safeUser = sanitizeCustomer(newCustomer);
    return { token: issueCustomerToken(safeUser), user: safeUser };
  }

  async login(payload: { identifier?: string; phone?: string; email?: string; password?: string }) {
    const rawIdentifier = String(payload.identifier || payload.phone || payload.email || '').trim();
    const password = String(payload.password || '').trim();

    if (!rawIdentifier || !password) {
      throw new AppError('Please enter your mobile number/email and password.', 400);
    }

    const identifierLower = rawIdentifier.toLowerCase();
    const identifierDigits = normalizePhone(rawIdentifier);
    const users = await this.getAllCustomers();

    const matched = users.find((u) => {
      const phoneMatch = identifierDigits.length >= 10 && normalizePhone(u.phone) === identifierDigits;
      const emailMatch = Boolean(u.email) && u.email.trim().toLowerCase() === identifierLower;
      return phoneMatch || emailMatch;
    });

    if (!matched || !verifyPassword(password, matched.passwordHash)) {
      throw new AppError('Invalid mobile number/email or password.', 401);
    }

    const safeUser = sanitizeCustomer(matched);
    return { token: issueCustomerToken(safeUser), user: safeUser };
  }

  async listCustomers(): Promise<SafeCustomerUser[]> {
    const users = await this.getAllCustomers();
    return users.map(sanitizeCustomer);
  }

  async getProfile(userId: string): Promise<SafeCustomerUser> {
    const users = await this.getAllCustomers();
    const found = users.find((u) => u.id === userId);
    if (!found) {
      throw new AppError('Customer account not found.', 404);
    }
    return sanitizeCustomer(found);
  }

  async updateProfile(
    userId: string,
    data: { fullName?: string; name?: string; email?: string; district?: string; role?: string; avatarUrl?: string }
  ): Promise<SafeCustomerUser> {
    const users = await this.getAllCustomers();
    const target = users.find((u) => u.id === userId);
    if (!target) {
      throw new AppError('Customer account not found.', 404);
    }

    const incomingName = data.fullName !== undefined ? data.fullName : data.name;
    const updated: StoredCustomerUser = {
      ...target,
      fullName: incomingName !== undefined ? String(incomingName).trim() || target.fullName : target.fullName,
      email: data.email !== undefined ? String(data.email).trim().toLowerCase() : target.email,
      district: data.district !== undefined ? String(data.district).trim() : target.district,
      role: 'CUSTOMER',
      avatarUrl: data.avatarUrl !== undefined ? String(data.avatarUrl).trim() : target.avatarUrl,
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `UPDATE customer_users
           SET full_name = $2, email = $3, district = $4, role = $5, avatar_url = $6
           WHERE id = $1`,
          [userId, updated.fullName, updated.email, updated.district, updated.role, updated.avatarUrl]
        );
      } catch (err: any) {
        console.warn('Customer profile DB update fallback:', err.message);
      }
    }

    setLocalCollection(
      CUSTOMER_STORE_KEY,
      users.map((u) => (u.id === userId ? updated : u))
    );
    return sanitizeCustomer(updated);
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<boolean> {
    if (!currentPassword || !newPassword || newPassword.trim().length < 4) {
      throw new AppError('Current password and new password (min 4 chars) are required.', 400);
    }

    const users = await this.getAllCustomers();
    const target = users.find((u) => u.id === userId);
    if (!target) {
      throw new AppError('Customer account not found.', 404);
    }
    if (!verifyPassword(currentPassword, target.passwordHash)) {
      throw new AppError('Current password is incorrect.', 401);
    }

    const nextHash = hashPassword(newPassword.trim());
    if (isDatabaseConnected()) {
      try {
        await pool.query('UPDATE customer_users SET password_hash = $2 WHERE id = $1', [userId, nextHash]);
      } catch (err: any) {
        console.warn('Customer password DB update fallback:', err.message);
      }
    }

    setLocalCollection(
      CUSTOMER_STORE_KEY,
      users.map((u) => (u.id === userId ? { ...u, passwordHash: nextHash } : u))
    );
    return true;
  }
}

export default new CustomerAuthService();
