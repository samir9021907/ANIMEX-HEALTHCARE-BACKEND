import { Router } from 'express';
import customerAuthController from '../controllers/customer-auth.controller';
import { customerAuthMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.post('/register', customerAuthController.register);
router.post('/login', customerAuthController.login);
router.get('/me', customerAuthMiddleware, customerAuthController.me);
router.put('/me', customerAuthMiddleware, customerAuthController.updateProfile);
router.patch('/me', customerAuthMiddleware, customerAuthController.updateProfile);
router.post('/change-password', customerAuthMiddleware, customerAuthController.changePassword);

export default router;
