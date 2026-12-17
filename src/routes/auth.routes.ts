import { Router } from 'express';
import authController from '../controllers/auth.controller';
import { authMiddleware, requireOwner } from '../middlewares/auth.middleware';

const router = Router();

router.post('/login', authController.login);
router.get('/me', authMiddleware, authController.me);
router.post('/change-password', authMiddleware, authController.changePassword);

// Owner-only portal user management
router.get('/users', authMiddleware, requireOwner, authController.listUsers);
router.post('/users', authMiddleware, requireOwner, authController.createUser);
router.patch('/users/:id', authMiddleware, requireOwner, authController.updateUser);
router.delete('/users/:id', authMiddleware, requireOwner, authController.deleteUser);

export default router;
