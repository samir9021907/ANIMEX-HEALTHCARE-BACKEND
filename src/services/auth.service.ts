import { pool, isDatabaseConnected } from '../config/db';
import { generateToken } from '../utils/jwt.util';
import { AppError } from '../utils/app-error.util';
import { hashPassword, verifyPassword } from '../utils/password.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';
import { UserRole, normalizeUserRole, getPermissionsForRole } from '../utils/rbac.util';
import customerAuthService from './customer-auth.service';

export interface StoredPortalUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: UserRole;
  allowedTabs: string[];
  isOwner: boolean;
  active: boolean;
  createdAt: string;
}

export type SafePortalUser = Omit<StoredPortalUser, 'passwordHash'> & {
  permissions: string[];
};

const USERS_STORE_KEY = 'portal_users';

const getDefaultSeedUsers = (): StoredPortalUser[] => [
  {
    id: 'usr-owner-1',
    name: 'Karan Rahane & Pratik Rahane',
    email: 'admin@animexhealth.com',
    phone: '8999323908',
    passwordHash: hashPassword(process.env.DEFAULT_ADMIN_PASSWORD || 'admin123'),
    role: 'ADMIN',
    allowedTabs: ['ALL'],
    isOwner: true,
    active: true,
    createdAt: '2026-05-26',
  },
];

const sanitizeUser = (u: StoredPortalUser): SafePortalUser => {
  const role = normalizeUserRole(u.role);
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    phone: u.phone || '',
    role,
    permissions: getPermissionsForRole(role),
    allowedTabs:
      role === 'ADMIN'
        ? Array.isArray(u.allowedTabs)
          ? u.allowedTabs
          : ['ALL']
        : [],
    isOwner: Boolean(u.isOwner),
    active: Boolean(u.active),
    createdAt: u.createdAt,
  };
};

const mapRow = (r: any): StoredPortalUser => ({
  id: r.id,
  name: r.name,
  email: r.email,
  phone: r.phone || '',
  passwordHash: r.password_hash,
  role: normalizeUserRole(r.role),
  allowedTabs: Array.isArray(r.allowed_tabs) ? r.allowed_tabs : ['overview'],
  isOwner: Boolean(r.is_owner),
  active: Boolean(r.active),
  createdAt: r.created_at ? new Date(r.created_at).toISOString().split('T')[0] : '',
});

const normalizePhone = (value: string): string => {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
};

export class AuthService {
  private async getAllStoredUsers(): Promise<StoredPortalUser[]> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM portal_users ORDER BY is_owner DESC, created_at DESC');
        if (res.rows && res.rows.length > 0) {
          return res.rows.map(mapRow);
        }
      } catch (err: any) {
        console.warn('Portal users DB read fallback:', err.message);
      }
    }
    return getLocalCollection<StoredPortalUser[]>(USERS_STORE_KEY, getDefaultSeedUsers());
  }

  private async saveLocalUsers(users: StoredPortalUser[]) {
    setLocalCollection(USERS_STORE_KEY, users);
  }

  async login(payload: { identifier?: string; email?: string; username?: string; password?: string }) {
    const rawIdentifier = String(payload.identifier || payload.email || payload.username || '').trim();
    const password = String(payload.password || '').trim();

    if (!rawIdentifier || !password) {
      throw new AppError('Please enter your username/email/phone and password.', 400);
    }

    const identifierLower = rawIdentifier.toLowerCase();
    const identifierDigits = normalizePhone(rawIdentifier);
    const users = await this.getAllStoredUsers();

    const matched = users.find((u) => {
      const emailMatch = u.email.trim().toLowerCase() === identifierLower;
      const nameMatch = u.name.trim().toLowerCase() === identifierLower;
      const phoneMatch = identifierDigits.length >= 10 && normalizePhone(u.phone) === identifierDigits;
      // Support legacy owner alias 'owner@animexhealth.com' / 'admin' for primary owner
      const ownerAliasMatch =
        u.isOwner && (identifierLower === 'owner@animexhealth.com' || identifierLower === 'admin');
      return emailMatch || nameMatch || phoneMatch || ownerAliasMatch;
    });

    if (!matched) {
      // Fallback to customer accounts so any customer who signs in receives role 'CUSTOMER'
      return customerAuthService.login(payload);
    }

    if (!verifyPassword(password, matched.passwordHash)) {
      throw new AppError('Invalid credentials or access disabled. Please contact Portal Administrator.', 401);
    }

    if (!matched.active) {
      throw new AppError('This portal account is currently disabled. Contact the Owner.', 403);
    }

    const safeUser = sanitizeUser(matched);
    const token = generateToken({
      id: safeUser.id,
      name: safeUser.name,
      email: safeUser.email,
      phone: safeUser.phone,
      role: safeUser.role,
      permissions: safeUser.permissions,
      isOwner: safeUser.isOwner,
      allowedTabs: safeUser.allowedTabs,
      accountType: safeUser.role,
    });

    return { token, user: safeUser };
  }

  async getCurrentUser(userId: string): Promise<SafePortalUser> {
    const users = await this.getAllStoredUsers();
    const found = users.find((u) => u.id === userId);
    if (!found) {
      throw new AppError('Account not found.', 404);
    }
    return sanitizeUser(found);
  }

  async listUsers(): Promise<SafePortalUser[]> {
    const users = await this.getAllStoredUsers();
    return users.map(sanitizeUser);
  }

  async createUser(data: {
    name?: string;
    email?: string;
    phone?: string;
    password?: string;
    role?: string;
    allowedTabs?: string[];
  }): Promise<SafePortalUser> {
    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim().toLowerCase();
    const phone = normalizePhone(data.phone || (/\d{10}/.test(email) ? email : ''));
    const password = String(data.password || '').trim();
    const role = normalizeUserRole(data.role || 'ADMIN');
    const allowedTabs =
      role === 'CUSTOMER'
        ? []
        : Array.isArray(data.allowedTabs) && data.allowedTabs.length > 0
        ? data.allowedTabs
        : ['ALL'];

    if (!name || !email || password.length < 4) {
      throw new AppError('Name, Email/Username, and Password (min 4 characters) are required.', 400);
    }

    const existing = await this.getAllStoredUsers();
    if (existing.some((u) => u.email.trim().toLowerCase() === email)) {
      throw new AppError('A portal user with this email or username already exists.', 409);
    }

    const newUser: StoredPortalUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      phone,
      passwordHash: hashPassword(password),
      role,
      allowedTabs,
      isOwner: allowedTabs.includes('ALL'),
      active: true,
      createdAt: new Date().toISOString().split('T')[0],
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO portal_users (id, name, email, phone, password_hash, role, allowed_tabs, is_owner, active)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [
            newUser.id,
            newUser.name,
            newUser.email,
            newUser.phone,
            newUser.passwordHash,
            newUser.role,
            newUser.allowedTabs,
            newUser.isOwner,
            newUser.active,
          ]
        );
      } catch (err: any) {
        console.warn('Portal user DB insert fallback:', err.message);
      }
    }

    await this.saveLocalUsers([newUser, ...existing]);
    return sanitizeUser(newUser);
  }

  async updateUser(
    id: string,
    data: { active?: boolean; allowedTabs?: string[]; role?: string; password?: string; name?: string; phone?: string }
  ): Promise<SafePortalUser> {
    const users = await this.getAllStoredUsers();
    const target = users.find((u) => u.id === id);
    if (!target) {
      throw new AppError('Portal user not found.', 404);
    }
    if (target.isOwner && data.active === false) {
      throw new AppError('Master Owner account cannot be disabled.', 400);
    }

    const nextRole = data.role !== undefined ? normalizeUserRole(data.role) : normalizeUserRole(target.role);
    const updated: StoredPortalUser = {
      ...target,
      name: data.name !== undefined ? String(data.name).trim() || target.name : target.name,
      phone: data.phone !== undefined ? normalizePhone(data.phone) : target.phone,
      role: nextRole,
      allowedTabs:
        nextRole === 'CUSTOMER'
          ? []
          : Array.isArray(data.allowedTabs) && data.allowedTabs.length > 0
          ? data.allowedTabs
          : target.allowedTabs,
      active: typeof data.active === 'boolean' ? data.active : target.active,
      passwordHash:
        data.password && String(data.password).trim().length >= 4
          ? hashPassword(String(data.password).trim())
          : target.passwordHash,
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `UPDATE portal_users
           SET name = $2, phone = $3, role = $4, allowed_tabs = $5, active = $6, password_hash = $7
           WHERE id = $1`,
          [
            id,
            updated.name,
            updated.phone,
            updated.role,
            updated.allowedTabs,
            updated.active,
            updated.passwordHash,
          ]
        );
      } catch (err: any) {
        console.warn('Portal user DB update fallback:', err.message);
      }
    }

    await this.saveLocalUsers(users.map((u) => (u.id === id ? updated : u)));
    return sanitizeUser(updated);
  }

  async deleteUser(id: string): Promise<boolean> {
    const users = await this.getAllStoredUsers();
    const target = users.find((u) => u.id === id);
    if (!target) {
      throw new AppError('Portal user not found.', 404);
    }
    if (target.isOwner) {
      throw new AppError('Master Owner account cannot be deleted.', 400);
    }

    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM portal_users WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Portal user DB delete fallback:', err.message);
      }
    }

    await this.saveLocalUsers(users.filter((u) => u.id !== id));
    return true;
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<boolean> {
    if (!currentPassword || !newPassword || newPassword.trim().length < 4) {
      throw new AppError('Current password and new password (min 4 chars) are required.', 400);
    }
    const users = await this.getAllStoredUsers();
    const target = users.find((u) => u.id === userId);
    if (!target) {
      throw new AppError('User not found.', 404);
    }
    if (!verifyPassword(currentPassword, target.passwordHash)) {
      throw new AppError('Current password is incorrect.', 401);
    }
    await this.updateUser(userId, { password: newPassword.trim() });
    return true;
  }
}

export default new AuthService();
