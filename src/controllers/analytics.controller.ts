import { Request, Response, NextFunction } from 'express';
import analyticsService from '../services/analytics.service';
import { successResponse } from '../utils/response.util';

export class AnalyticsController {
  recordVisit = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { visitorId, page } = req.body || {};
      const origin = String(req.headers.origin || req.headers.referer || '');
      const stats = await analyticsService.recordVisit({ visitorId, page, origin });
      return successResponse(res, stats, 'Visit recorded');
    } catch (error) {
      next(error);
    }
  };

  getVisitStats = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const forceRefresh = req.query.fresh === '1' || req.query.fresh === 'true';
      const stats = await analyticsService.getVisitStats(forceRefresh);
      return successResponse(res, stats);
    } catch (error) {
      next(error);
    }
  };
}

export default new AnalyticsController();
