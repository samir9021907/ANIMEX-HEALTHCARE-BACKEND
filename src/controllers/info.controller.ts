import { Request, Response, NextFunction } from 'express';
import infoService from '../services/info.service';
import { successResponse } from '../utils/response.util';

export class InfoController {
  getCertificates = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await infoService.getCertificates();
      return successResponse(res, data);
    } catch (error) {
      next(error);
    }
  };

  createCertificate = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await infoService.createCertificate(req.body || {});
      return successResponse(res, data, 'Certificate added.', 201);
    } catch (error) {
      next(error);
    }
  };

  updateCertificate = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await infoService.updateCertificate(String(req.params.id), req.body || {});
      return successResponse(res, data, 'Certificate updated.');
    } catch (error) {
      next(error);
    }
  };

  deleteCertificate = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await infoService.deleteCertificate(String(req.params.id));
      return successResponse(res, null, 'Certificate deleted.');
    } catch (error) {
      next(error);
    }
  };

  getTestimonials = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = infoService.getTestimonials();
      return successResponse(res, data);
    } catch (error) {
      next(error);
    }
  };

  getFaqs = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = infoService.getFaqs();
      return successResponse(res, data);
    } catch (error) {
      next(error);
    }
  };

  getCompanyDetails = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await infoService.getCompanyDetails();
      return successResponse(res, data);
    } catch (error) {
      next(error);
    }
  };

  updateCompanyDetails = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await infoService.updateCompanyDetails(req.body || {});
      return successResponse(res, data, 'Company settings saved and synced live.');
    } catch (error) {
      next(error);
    }
  };

  getAdminStats = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const stats = await infoService.getAdminStats();
      return successResponse(res, stats);
    } catch (error) {
      next(error);
    }
  };
}

export default new InfoController();
