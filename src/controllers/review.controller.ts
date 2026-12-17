import { Request, Response, NextFunction } from 'express';
import reviewService from '../services/review.service';
import { successResponse } from '../utils/response.util';

export class ReviewController {
  getAllAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const reviews = await reviewService.getAllReviews(true);
      return successResponse(res, reviews);
    } catch (error) {
      next(error);
    }
  };

  getByProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const reviews = await reviewService.getReviewsByProduct(String(req.params.productId));
      return successResponse(res, reviews);
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const review = await reviewService.createReview(req.body);
      return successResponse(res, review, 'Thank you! Your review has been published.', 201);
    } catch (error) {
      next(error);
    }
  };

  updateStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const review = await reviewService.updateReviewStatus(String(req.params.id), req.body || {});
      return successResponse(res, review, 'Review updated.');
    } catch (error) {
      next(error);
    }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await reviewService.deleteReview(String(req.params.id));
      return successResponse(res, null, 'Review deleted.');
    } catch (error) {
      next(error);
    }
  };
}

export default new ReviewController();
