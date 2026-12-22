import { Router } from 'express';
import authController from '../controllers/auth.controller';
import { authMiddleware, requireRole } from '../middlewares/auth.middleware';

const router = Router();

// Public registration always assigns default role 'CUSTOMER'
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', authMiddleware, authController.me);
router.post('/change-password', authMiddleware, authController.changePassword);

// Admin-only user management (only an existing ADMIN can create a new ADMIN)
router.get('/users', authMiddleware, requireRole('ADMIN'), authController.listUsers);
router.post('/users', authMiddleware, requireRole('ADMIN'), authController.createUser);
router.patch('/users/:id', authMiddleware, requireRole('ADMIN'), authController.updateUser);
router.delete('/users/:id', authMiddleware, requireRole('ADMIN'), authController.deleteUser);

export default router;
