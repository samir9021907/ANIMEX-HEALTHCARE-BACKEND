import { Router } from 'express';
import productController from '../controllers/product.controller';
import { authMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', authMiddleware, requireTabAccess('products'), productController.createProduct);
router.put('/:id', authMiddleware, requireTabAccess('products'), productController.updateProduct);
router.delete('/:id', authMiddleware, requireTabAccess('products'), productController.deleteProduct);

export default router;
