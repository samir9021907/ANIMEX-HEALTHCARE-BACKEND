import { Router } from 'express';
import analyticsController from '../controllers/analytics.controller';

const router = Router();

router.post('/visit', analyticsController.recordVisit);
router.get('/views', analyticsController.getVisitStats);

export default router;
