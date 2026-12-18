import { Response, NextFunction } from 'express';
import quotationService from '../services/quotation.service';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { successResponse } from '../utils/response.util';

export class QuotationController {
  getAllQuotations = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const quotations = await quotationService.getAllQuotations();
      return successResponse(res, quotations);
    } catch (error) {
      next(error);
    }
  };

  getQuotationById = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const quotation = await quotationService.getQuotationById(String(req.params.id));
      return successResponse(res, quotation);
    } catch (error) {
      next(error);
    }
  };

  createQuotation = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const quotation = await quotationService.createQuotation(req.body || {});
      return successResponse(res, quotation, 'Quotation saved successfully.', 201);
    } catch (error) {
      next(error);
    }
  };

  updateQuotation = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const quotation = await quotationService.updateQuotation(String(req.params.id), req.body || {});
      return successResponse(res, quotation, 'Quotation updated successfully.');
    } catch (error) {
      next(error);
    }
  };

  deleteQuotation = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      await quotationService.deleteQuotation(String(req.params.id));
      return successResponse(res, null, 'Quotation deleted successfully.');
    } catch (error) {
      next(error);
    }
  };
}

export default new QuotationController();
