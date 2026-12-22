export type UserRole = 'ADMIN' | 'CUSTOMER';

export const ROLES = {
  ADMIN: 'ADMIN' as UserRole,
  CUSTOMER: 'CUSTOMER' as UserRole,
};

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  ADMIN: [
    'ALL',
    'products:create',
    'products:read',
    'products:update',
    'products:delete',
    'orders:create',
    'orders:read',
    'orders:update',
    'orders:delete',
    'users:manage',
  ],
  CUSTOMER: [
    'products:read',
    'orders:create',
    'orders:read',
    'orders:update',
    'profile:read',
    'profile:update',
  ],
};

/**
 * Normalizes any legacy or custom role string to 'ADMIN' or 'CUSTOMER'.
 */
export const normalizeUserRole = (role?: string, accountType?: string): UserRole => {
  if (accountType === 'CUSTOMER') {
    return 'CUSTOMER';
  }
  const upper = String(role || '').trim().toUpperCase();
  if (upper === 'CUSTOMER' || upper === 'USER' || upper.includes('FARMER')) {
    return 'CUSTOMER';
  }
  return 'ADMIN';
};

/**
 * Returns the permission list for a given role.
 */
export const getPermissionsForRole = (role: UserRole): string[] => {
  return [...(ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS.CUSTOMER)];
};
