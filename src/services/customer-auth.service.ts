import { pool, isDatabaseConnected } from '../config/db';
import { AppError } from '../utils/app-error.util';
import { generateToken } from '../utils/jwt.util';
import { hashPassword, verifyPassword } from '../utils/password.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';
import enquiryService from './enquiry.service';

export interface StoredCustomerUser {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  district: string;
  role: 'Farmer / Dairy Owner' | 'Veterinary Doctor' | 'Medical Store / Dealer';
  passwordHash: string;
  avatarUrl?: string;
  createdAt: string;
}

export type SafeCustomerUser = Omit<StoredCustomerUser, 'passwordHash'>;

const CUSTOMER_USERS_KEY = 'customer_users';

const normalizePhone = (value: string): string => {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits.slice(0, 10);
};

const sanitize = (u: StoredCustomerUser): SafeCustomerUser => ({
  id: u.id,
  fullName: u.fullName,
  phone: u.phone,
  email: u.email || '',
  district: u.district || '',
  role: u.role,
  avatarUrl: u.avatarUrl || '',
  createdAt: u.createdAt,
});

const mapRow = (r: any): StoredCustomerUser => ({
  id: r.id,
  fullName: r.full_name,
  phone: r.phone,
  email: r.email || '',
  district: r.district || '',
  role: r.role || 'Farmer / Dairy Owner',
  passwordHash: r.password_hash,
  avatarUrl: r.avatar_url || '',
  createdAt: r.created_at ? new Date(r.created_at).toISOString().split('T')[0] : '',
});

const issueCustomerToken = (user: SafeCustomerUser): string =>
  generateToken({
    id: user.id,
    name: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    isOwner: false,
    allowedTabs: [],
    accountType: 'CUSTOMER',
  });

export class CustomerAuthService {
  private async getAll(): Promise<StoredCustomerUser[]> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM customer_users ORDER BY created_at DESC');
        if (res.rows) return res.rows.map(mapRow);
      } catch (err: any) {
        console.warn('Customer users DB read fallback:', err.message);
      }
    }
    return getLocalCollection<StoredCustomerUser[]>(CUSTOMER_USERS_KEY, []);
  }

  async register(data: any): Promise<{ token: string; user: SafeCustomerUser }> {
    const fullName = String(data.fullName || '').trim();
    const digits = normalizePhone(data.phone);
    const email = String(data.email || '').trim().toLowerCase();
    const district = String(data.district || '').trim();
    const role = (['Farmer / Dairy Owner', 'Veterinary Doctor', 'Medical Store / Dealer'].includes(data.role)
      ? data.role
      : 'Farmer / Dairy Owner') as StoredCustomerUser['role'];
    const password = String(data.password || '').trim();

    if (fullName.length < 2) {
      throw new AppError('Please enter your full name (min 2 characters).', 400);
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      throw new AppError('Please enter a valid 10-digit Indian mobile number.', 400);
    }
    if (email && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      throw new AppError('Please provide a valid email address.', 400);
    }
    if (password.length < 6) {
      throw new AppError('Password must be at least 6 characters long.', 400);
    }

    const existing = await this.getAll();
    if (existing.some((u) => normalizePhone(u.phone) === digits)) {
      throw new AppError('An account with this mobile number already exists. Please Sign In.', 409);
    }
    if (email && existing.some((u) => u.email && u.email.toLowerCase() === email)) {
      throw new AppError('An account with this email already exists. Please Sign In.', 409);
    }

    const newUser: StoredCustomerUser = {
      id: `cust-${Date.now()}`,
      fullName,
      phone: `+91 ${digits}`,
      email,
      district,
      role,
      passwordHash: hashPassword(password),
      avatarUrl: '',
      createdAt: new Date().toISOString().split('T')[0],
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO customer_users (id, full_name, phone, email, district, role, password_hash, avatar_url)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
          [
            newUser.id,
            newUser.fullName,
            newUser.phone,
            newUser.email,
            newUser.district,
            newUser.role,
            newUser.passwordHash,
            newUser.avatarUrl || '',
          ]
        );
      } catch (err: any) {
        console.warn('Customer user DB insert fallback:', err.message);
      }
    }

    setLocalCollection(CUSTOMER_USERS_KEY, [newUser, ...existing]);
    const safeUser = sanitize(newUser);
    return { token: issueCustomerToken(safeUser), user: safeUser };
  }

  async login(data: { identifier?: string; password?: string }): Promise<{ token: string; user: SafeCustomerUser }> {
    const rawId = String(data.identifier || '').trim();
    const password = String(data.password || '').trim();
    if (!rawId || !password) {
      throw new AppError('Please enter your mobile number or email and password.', 400);
    }

    const idLower = rawId.toLowerCase();
    const digits = normalizePhone(rawId);
    const all = await this.getAll();

    const matched = all.find((u) => {
      const phoneMatch = digits.length === 10 && normalizePhone(u.phone) === digits;
      const emailMatch = Boolean(u.email) && u.email.trim().toLowerCase() === idLower;
      return phoneMatch || emailMatch;
    });

    if (!matched || !verifyPassword(password, matched.passwordHash)) {
      throw new AppError('Invalid mobile/email or password.', 401);
    }

    const safeUser = sanitize(matched);
    return { token: issueCustomerToken(safeUser), user: safeUser };
  }

  async getProfile(userId: string): Promise<SafeCustomerUser> {
    const all = await this.getAll();
    const found = all.find((u) => u.id === userId);
    if (!found) throw new AppError('Account not found.', 404);
    return sanitize(found);
  }

  async updateProfile(userId: string, updates: any): Promise<SafeCustomerUser> {
    const all = await this.getAll();
    const target = all.find((u) => u.id === userId);
    if (!target) throw new AppError('Account not found.', 404);

    const updated: StoredCustomerUser = {
      ...target,
      fullName: updates.fullName !== undefined ? String(updates.fullName).trim() || target.fullName : target.fullName,
      district: updates.district !== undefined ? String(updates.district).trim() : target.district,
      role: ['Farmer / Dairy Owner', 'Veterinary Doctor', 'Medical Store / Dealer'].includes(updates.role)
        ? updates.role
        : target.role,
      avatarUrl: updates.avatarUrl !== undefined ? String(updates.avatarUrl) : target.avatarUrl,
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `UPDATE customer_users SET full_name = $2, district = $3, role = $4, avatar_url = $5 WHERE id = $1`,
          [userId, updated.fullName, updated.district, updated.role, updated.avatarUrl || '']
        );
      } catch (err: any) {
        console.warn('Customer profile DB update fallback:', err.message);
      }
    }

    setLocalCollection(
      CUSTOMER_USERS_KEY,
      all.map((u) => (u.id === userId ? updated : u))
    );
    return sanitize(updated);
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<boolean> {
    if (!currentPassword || !newPassword || newPassword.trim().length < 6) {
      throw new AppError('Current password and new password (min 6 characters) are required.', 400);
    }
    const all = await this.getAll();
    const target = all.find((u) => u.id === userId);
    if (!target) throw new AppError('Account not found.', 404);
    if (!verifyPassword(currentPassword, target.passwordHash)) {
      throw new AppError('Current password is incorrect.', 401);
    }

    const nextHash = hashPassword(newPassword.trim());
    if (isDatabaseConnected()) {
      try {
        await pool.query(`UPDATE customer_users SET password_hash = $2 WHERE id = $1`, [userId, nextHash]);
      } catch (err: any) {
        console.warn('Customer password DB update fallback:', err.message);
      }
    }

    setLocalCollection(
      CUSTOMER_USERS_KEY,
      all.map((u) => (u.id === userId ? { ...u, passwordHash: nextHash } : u))
    );
    return true;
  }

  async getMyEnquiries(userId: string) {
    const profile = await this.getProfile(userId);
    const userDigits = normalizePhone(profile.phone);
    const userEmail = (profile.email || '').trim().toLowerCase();
    const allEnqs = await enquiryService.getAllEnquiries();
    return allEnqs.filter((e) => {
      if (e.message === 'FOOTER_NEWSLETTER_SUBSCRIPTION') return false;
      const phoneMatch = userDigits.length === 10 && normalizePhone(e.phone) === userDigits;
      const emailMatch = Boolean(userEmail) && (e.email || '').trim().toLowerCase() === userEmail;
      return phoneMatch || emailMatch;
    });
  }
}

export default new CustomerAuthService();
