import { Router } from 'express';
import diseaseController from '../controllers/disease.controller';

const router = Router();

router.get('/', diseaseController.getDiseases);
router.post('/', diseaseController.createDisease);
router.put('/:id', diseaseController.updateDisease);
router.delete('/:id', diseaseController.deleteDisease);

export default router;
