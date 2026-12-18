import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.util';
import { errorResponse } from '../utils/response.util';

export interface PortalAuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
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
  return decoded as PortalAuthUser;
};

/**
 * Requires a valid Admin Portal Bearer JWT on protected admin endpoints.
 */
export const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const user = extractBearerUser(req);
  if (!user || user.accountType === 'CUSTOMER') {
    return errorResponse(res, 'Authentication required. Please sign in to the Admin Portal.', 401);
  }
  req.user = user;
  next();
};

/**
 * Requires a valid Customer Account Bearer JWT on customer profile endpoints.
 */
export const customerAuthMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const user = extractBearerUser(req);
  if (!user || user.accountType !== 'CUSTOMER') {
    return errorResponse(res, 'Please sign in to your ANIMEX account.', 401);
  }
  req.user = user;
  next();
};

/**
 * Attaches req.user when a valid Admin Bearer JWT is supplied, without rejecting public visitors.
 */
export const optionalAuthMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const user = extractBearerUser(req);
  if (user && user.accountType !== 'CUSTOMER') {
    req.user = user;
  }
  next();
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
 * Ensures the authenticated user has access to the requested portal module tab.
 */
export const requireTabAccess = (tab: string | string[]) => {
  const allowedKeys = Array.isArray(tab) ? tab : [tab];
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return errorResponse(res, 'Authentication required.', 401);
    }
    const tabs = req.user.allowedTabs || [];
    if (req.user.isOwner || tabs.includes('ALL') || allowedKeys.some(k => tabs.includes(k))) {
      return next();
    }
    return errorResponse(res, `Access denied: your account does not have '${allowedKeys.join(' or ')}' permission.`, 403);
  };
};
