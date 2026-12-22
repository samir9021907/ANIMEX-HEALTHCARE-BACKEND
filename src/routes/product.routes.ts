import { Router } from 'express';
import productController from '../controllers/product.controller';
import { authMiddleware, requireRole, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', authMiddleware, requireRole('ADMIN'), requireTabAccess('products'), productController.createProduct);
router.put('/:id', authMiddleware, requireRole('ADMIN'), requireTabAccess('products'), productController.updateProduct);
router.delete('/:id', authMiddleware, requireRole('ADMIN'), requireTabAccess('products'), productController.deleteProduct);

export default router;
