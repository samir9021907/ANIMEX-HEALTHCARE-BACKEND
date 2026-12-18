import { Router } from 'express';
import infoController from '../controllers/info.controller';
import { authMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.get('/certificates', infoController.getCertificates);
router.get('/testimonials', infoController.getTestimonials);
router.get('/faqs', infoController.getFaqs);
router.get('/company-details', infoController.getCompanyDetails);
router.put('/company-details', authMiddleware, requireTabAccess(['settings', 'about']), infoController.updateCompanyDetails);
router.get('/admin/stats', authMiddleware, infoController.getAdminStats);

export default router;
