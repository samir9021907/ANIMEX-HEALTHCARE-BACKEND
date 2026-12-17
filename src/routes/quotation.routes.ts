import { Router } from 'express';
import quotationController from '../controllers/quotation.controller';
import { authMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.use(authMiddleware, requireTabAccess('quotations'));

router.get('/', quotationController.list);
router.post('/', quotationController.save);
router.patch('/:id/status', quotationController.updateStatus);
router.delete('/:id', quotationController.remove);

export default router;
