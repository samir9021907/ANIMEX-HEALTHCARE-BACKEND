import { Router } from 'express';
import quotationController from '../controllers/quotation.controller';
import { authMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', authMiddleware, requireTabAccess('quotations'), quotationController.getAllQuotations);
router.get('/:id', authMiddleware, requireTabAccess('quotations'), quotationController.getQuotationById);
router.post('/', authMiddleware, requireTabAccess('quotations'), quotationController.createQuotation);
router.put('/:id', authMiddleware, requireTabAccess('quotations'), quotationController.updateQuotation);
router.patch('/:id', authMiddleware, requireTabAccess('quotations'), quotationController.updateQuotation);
router.patch('/:id/status', authMiddleware, requireTabAccess('quotations'), quotationController.updateQuotation);
router.delete('/:id', authMiddleware, requireTabAccess('quotations'), quotationController.deleteQuotation);

export default router;
