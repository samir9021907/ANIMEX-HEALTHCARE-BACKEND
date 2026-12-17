import { Router } from 'express';
import customerAuthController from '../controllers/customer-auth.controller';
import { customerAuthMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.post('/register', customerAuthController.register);
router.post('/login', customerAuthController.login);

router.get('/me', customerAuthMiddleware, customerAuthController.me);
router.patch('/me', customerAuthMiddleware, customerAuthController.updateMe);
router.post('/change-password', customerAuthMiddleware, customerAuthController.changePassword);
router.get('/my-enquiries', customerAuthMiddleware, customerAuthController.myEnquiries);

export default router;
