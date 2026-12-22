import { Router } from 'express';
import orderController from '../controllers/order.controller';
import {
  anyAuthMiddleware,
  authMiddleware,
  requirePermission,
  requireRole,
} from '../middlewares/auth.middleware';

const router = Router();

// Both ADMIN and CUSTOMER can list/view/create/update orders (customers scoped to their own orders)
router.get('/', anyAuthMiddleware, requirePermission('orders:read'), orderController.getAllOrders);
router.get('/:id', anyAuthMiddleware, requirePermission('orders:read'), orderController.getOrderById);
router.post('/', anyAuthMiddleware, requirePermission('orders:create'), orderController.createOrder);
router.put('/:id', anyAuthMiddleware, requirePermission('orders:update'), orderController.updateOrder);
router.patch('/:id', anyAuthMiddleware, requirePermission('orders:update'), orderController.updateOrder);

// Only ADMIN can delete orders
router.delete('/:id', authMiddleware, requireRole('ADMIN'), orderController.deleteOrder);

export default router;
