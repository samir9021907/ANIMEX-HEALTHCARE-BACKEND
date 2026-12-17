import { Router } from 'express';
import dealerController from '../controllers/dealer.controller';
import { authMiddleware, optionalAuthMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', optionalAuthMiddleware, dealerController.getAllDealers);
router.post('/register', optionalAuthMiddleware, dealerController.registerDealer);
router.put('/:id', authMiddleware, requireTabAccess('dealers'), dealerController.updateDealer);
router.patch('/:id/status', authMiddleware, requireTabAccess('dealers'), dealerController.updateStatus);
router.delete('/:id', authMiddleware, requireTabAccess('dealers'), dealerController.deleteDealer);

export default router;
