import { Response, NextFunction } from 'express';
import authService from '../services/auth.service';
import customerAuthService from '../services/customer-auth.service';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { successResponse } from '../utils/response.util';

export class AuthController {
  register = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      // Public sign-up always assigns the default CUSTOMER role
      const result = await customerAuthService.register(req.body || {});
      return res.status(201).json({
        success: true,
        message: 'Account created successfully.',
        token: result.token,
        user: result.user,
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const result = await authService.login(req.body);
      return res.json({
        success: true,
        token: result.token,
        user: result.user,
      });
    } catch (error) {
      next(error);
    }
  };

  me = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const user = await authService.getCurrentUser(req.user!.id);
      return successResponse(res, user);
    } catch (error) {
      next(error);
    }
  };

  listUsers = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const users = await authService.listUsers();
      return successResponse(res, users);
    } catch (error) {
      next(error);
    }
  };

  createUser = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const user = await authService.createUser(req.body);
      return successResponse(res, user, 'Portal user access granted.', 201);
    } catch (error) {
      next(error);
    }
  };

  updateUser = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const user = await authService.updateUser(String(req.params.id), req.body);
      return successResponse(res, user, 'Portal user updated.');
    } catch (error) {
      next(error);
    }
  };

  deleteUser = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      await authService.deleteUser(String(req.params.id));
      return successResponse(res, null, 'Portal user removed.');
    } catch (error) {
      next(error);
    }
  };

  changePassword = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { currentPassword, newPassword } = req.body || {};
      await authService.changePassword(req.user!.id, currentPassword, newPassword);
      return successResponse(res, null, 'Password updated successfully.');
    } catch (error) {
      next(error);
    }
  };
}

export default new AuthController();
