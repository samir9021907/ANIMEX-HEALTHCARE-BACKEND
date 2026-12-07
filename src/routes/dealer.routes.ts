import { Router } from 'express';
import dealerController from '../controllers/dealer.controller';

const router = Router();

router.get('/', dealerController.getAllDealers);
router.post('/register', dealerController.registerDealer);
router.put('/:id', dealerController.updateDealer);
router.patch('/:id/status', dealerController.updateStatus);
router.delete('/:id', dealerController.deleteDealer);

export default router;
