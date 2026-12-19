import { Response, NextFunction } from 'express';
import customerAuthService from '../services/customer-auth.service';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { successResponse } from '../utils/response.util';

export class CustomerAuthController {
  register = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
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
      const result = await customerAuthService.login(req.body || {});
      return res.json({
        success: true,
        token: result.token,
        user: result.user,
      });
    } catch (error) {
      next(error);
    }
  };

  listCustomers = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const users = await customerAuthService.listCustomers();
      return successResponse(res, users);
    } catch (error) {
      next(error);
    }
  };

  me = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const user = await customerAuthService.getProfile(req.user!.id);
      return successResponse(res, user);
    } catch (error) {
      next(error);
    }
  };

  updateProfile = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const user = await customerAuthService.updateProfile(req.user!.id, req.body || {});
      return successResponse(res, user, 'Profile updated successfully.');
    } catch (error) {
      next(error);
    }
  };

  changePassword = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { currentPassword, newPassword } = req.body || {};
      await customerAuthService.changePassword(req.user!.id, currentPassword, newPassword);
      return successResponse(res, null, 'Password updated successfully.');
    } catch (error) {
      next(error);
    }
  };
}

export default new CustomerAuthController();
