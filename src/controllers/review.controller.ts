import { Response, NextFunction } from 'express';
import reviewService from '../services/review.service';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { successResponse } from '../utils/response.util';

export class ReviewController {
  getAllReviews = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const includeAll = Boolean(req.user) && req.query.includeAll === 'true';
      const productId = req.query.productId ? String(req.query.productId) : undefined;
      const reviews = await reviewService.getAllReviews({ productId, includeAll });
      return successResponse(res, reviews);
    } catch (error) {
      next(error);
    }
  };

  getReviewsByProduct = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const includeAll = Boolean(req.user) && req.query.includeAll === 'true';
      const reviews = await reviewService.getReviewsByProduct(String(req.params.productId), includeAll);
      return successResponse(res, reviews);
    } catch (error) {
      next(error);
    }
  };

  createReview = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const review = await reviewService.createReview(req.body || {});
      return successResponse(res, review, 'Thank you! Your review has been submitted.', 201);
    } catch (error) {
      next(error);
    }
  };

  updateReview = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const updated = await reviewService.updateReview(String(req.params.id), req.body || {});
      return successResponse(res, updated, 'Review updated successfully.');
    } catch (error) {
      next(error);
    }
  };

  deleteReview = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      await reviewService.deleteReview(String(req.params.id));
      return successResponse(res, null, 'Review deleted successfully.');
    } catch (error) {
      next(error);
    }
  };
}

export default new ReviewController();
