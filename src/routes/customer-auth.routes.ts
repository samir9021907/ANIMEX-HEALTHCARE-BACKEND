import { Router } from 'express';
import customerAuthController from '../controllers/customer-auth.controller';
import { authMiddleware, customerAuthMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.get('/users', authMiddleware, requireTabAccess(['subscribers', 'overview', 'enquiries']), customerAuthController.listCustomers);
router.post('/register', customerAuthController.register);
router.post('/login', customerAuthController.login);
router.get('/me', customerAuthMiddleware, customerAuthController.me);
router.put('/me', customerAuthMiddleware, customerAuthController.updateProfile);
router.patch('/me', customerAuthMiddleware, customerAuthController.updateProfile);
router.post('/change-password', customerAuthMiddleware, customerAuthController.changePassword);

export default router;
