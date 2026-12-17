import { Response, NextFunction } from 'express';
import quotationService from '../services/quotation.service';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { successResponse } from '../utils/response.util';

export class QuotationController {
  list = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const list = await quotationService.listQuotations();
      return successResponse(res, list);
    } catch (error) {
      next(error);
    }
  };

  save = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const saved = await quotationService.saveQuotation(req.body);
      return successResponse(res, saved, 'Quotation saved.', 201);
    } catch (error) {
      next(error);
    }
  };

  updateStatus = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const updated = await quotationService.updateStatus(String(req.params.id), req.body?.status);
      return successResponse(res, updated, 'Quotation status updated.');
    } catch (error) {
      next(error);
    }
  };

  remove = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      await quotationService.deleteQuotation(String(req.params.id));
      return successResponse(res, null, 'Quotation deleted.');
    } catch (error) {
      next(error);
    }
  };
}

export default new QuotationController();
