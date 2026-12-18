import { Router } from 'express';
import reviewController from '../controllers/review.controller';
import { authMiddleware, optionalAuthMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', optionalAuthMiddleware, reviewController.getAllReviews);
router.get('/product/:productId', optionalAuthMiddleware, reviewController.getReviewsByProduct);
router.post('/', reviewController.createReview);
router.patch('/:id', authMiddleware, requireTabAccess('reviews'), reviewController.updateReview);
router.patch('/:id/status', authMiddleware, requireTabAccess('reviews'), reviewController.updateReview);
router.delete('/:id', authMiddleware, requireTabAccess('reviews'), reviewController.deleteReview);

export default router;
