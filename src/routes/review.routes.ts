import { Router } from 'express';
import reviewController from '../controllers/review.controller';
import { authMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

// Public routes
router.get('/product/:productId', reviewController.getByProduct);
router.post('/', reviewController.create);

// Admin moderation routes
router.get('/', authMiddleware, requireTabAccess('products'), reviewController.getAllAdmin);
router.patch('/:id', authMiddleware, requireTabAccess('products'), reviewController.updateStatus);
router.delete('/:id', authMiddleware, requireTabAccess('products'), reviewController.remove);

export default router;
