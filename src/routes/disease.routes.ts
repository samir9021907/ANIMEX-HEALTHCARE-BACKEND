import { Router } from 'express';
import diseaseController from '../controllers/disease.controller';
import { authMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', diseaseController.getDiseases);
router.post('/', authMiddleware, requireTabAccess('diseases'), diseaseController.createDisease);
router.put('/:id', authMiddleware, requireTabAccess('diseases'), diseaseController.updateDisease);
router.delete('/:id', authMiddleware, requireTabAccess('diseases'), diseaseController.deleteDisease);

export default router;
