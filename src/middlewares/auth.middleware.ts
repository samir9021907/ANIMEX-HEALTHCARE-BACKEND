import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.util';
import { errorResponse } from '../utils/response.util';
import { UserRole, normalizeUserRole, getPermissionsForRole } from '../utils/rbac.util';

export interface PortalAuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  permissions: string[];
  isOwner: boolean;
  allowedTabs: string[];
  accountType?: 'ADMIN' | 'CUSTOMER';
}

export interface AuthenticatedRequest extends Request {
  user?: PortalAuthUser;
}

const extractBearerUser = (req: Request): PortalAuthUser | null => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);
  if (!decoded || !decoded.id) {
    return null;
  }

  const role = normalizeUserRole(decoded.role, decoded.accountType);
  const permissions =
    Array.isArray(decoded.permissions) && decoded.permissions.length > 0
      ? decoded.permissions
      : getPermissionsForRole(role);

  return {
    ...decoded,
    role,
    permissions,
    accountType: decoded.accountType || role,
  } as PortalAuthUser;
};

/**
 * Requires a valid Admin Bearer JWT on protected admin endpoints.
 */
export const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const user = extractBearerUser(req);
  if (!user || user.role !== 'ADMIN' || user.accountType === 'CUSTOMER') {
    return errorResponse(res, 'Admin authentication required. Please sign in as Admin.', 401);
  }
  req.user = user;
  next();
};

/**
 * Requires a valid Customer Account Bearer JWT on customer profile endpoints.
 */
export const customerAuthMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const user = extractBearerUser(req);
  if (!user || user.role !== 'CUSTOMER') {
    return errorResponse(res, 'Please sign in to your ANIMEX customer account.', 401);
  }
  req.user = user;
  next();
};

/**
 * Accepts any authenticated user (ADMIN or CUSTOMER).
 */
export const anyAuthMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const user = extractBearerUser(req);
  if (!user) {
    return errorResponse(res, 'Authentication required. Please sign in.', 401);
  }
  req.user = user;
  next();
};

/**
 * Attaches req.user when a valid Admin Bearer JWT is supplied, without rejecting public visitors.
 */
export const optionalAuthMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const user = extractBearerUser(req);
  if (user && user.role === 'ADMIN') {
    req.user = user;
  }
  next();
};

/**
 * Restricts an endpoint to specific user roles ('ADMIN' | 'CUSTOMER').
 */
export const requireRole = (...roles: UserRole[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return errorResponse(res, 'Authentication required.', 401);
    }
    if (!roles.includes(req.user.role)) {
      return errorResponse(res, `Access denied: ${roles.join(' or ')} role required.`, 403);
    }
    next();
  };
};

/**
 * Restricts an endpoint to users holding at least one of the required permissions (or 'ALL').
 */
export const requirePermission = (...requiredPermissions: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return errorResponse(res, 'Authentication required.', 401);
    }
    const userPermissions = req.user.permissions || [];
    if (
      req.user.role === 'ADMIN' ||
      req.user.isOwner ||
      userPermissions.includes('ALL') ||
      requiredPermissions.some((perm) => userPermissions.includes(perm))
    ) {
      return next();
    }
    return errorResponse(
      res,
      `Access denied: missing required permission (${requiredPermissions.join(', ')}).`,
      403
    );
  };
};

/**
 * Restricts an endpoint to Master Owner accounts only.
 */
export const requireOwner = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return errorResponse(res, 'Authentication required.', 401);
  }
  if (!req.user.isOwner && !req.user.allowedTabs?.includes('ALL')) {
    return errorResponse(res, 'Owner access required for this action.', 403);
  }
  next();
};

/**
 * Ensures the authenticated admin user has access to the requested portal module tab.
 */
export const requireTabAccess = (tab: string | string[]) => {
  const allowedKeys = Array.isArray(tab) ? tab : [tab];
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return errorResponse(res, 'Authentication required.', 401);
    }
    if (req.user.role !== 'ADMIN') {
      return errorResponse(res, 'Access denied: Admin role required.', 403);
    }
    const tabs = req.user.allowedTabs || [];
    if (req.user.isOwner || tabs.includes('ALL') || allowedKeys.some((k) => tabs.includes(k))) {
      return next();
    }
    return errorResponse(res, `Access denied: your account does not have '${allowedKeys.join(' or ')}' permission.`, 403);
  };
};
