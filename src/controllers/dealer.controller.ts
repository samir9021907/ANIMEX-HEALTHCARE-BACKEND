import { Response, NextFunction } from 'express';
import dealerService from '../services/dealer.service';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { successResponse } from '../utils/response.util';

export class DealerController {
  getAllDealers = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const filters = {
        state: req.query.state as string,
        district: req.query.district as string,
        includePending: Boolean(req.user),
      };

      const dealers = await dealerService.getAllDealers(filters);
      return successResponse(res, dealers);
    } catch (error) {
      next(error);
    }
  };

  registerDealer = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const isAdmin = Boolean(req.user);
      const dealer = await dealerService.registerDealer(req.body, isAdmin);
      return res.status(201).json({
        success: true,
        message: 'Dealer registration submitted successfully! Our marketing team will get in touch.',
        data: dealer,
      });
    } catch (error) {
      next(error);
    }
  };

  updateStatus = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { status } = req.body;
      const updated = await dealerService.updateDealerStatus(String(req.params.id), status);
      return res.json({
        success: true,
        message: `Dealer status updated to ${status}`,
        data: updated,
      });
    } catch (error) {
      next(error);
    }
  };

  updateDealer = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const updated = await dealerService.updateDealer(String(req.params.id), req.body);
      return res.json({
        success: true,
        message: 'Dealer updated successfully',
        data: updated,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteDealer = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      await dealerService.deleteDealer(String(req.params.id));
      return res.json({
        success: true,
        message: 'Dealer deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  };
}

export default new DealerController();
