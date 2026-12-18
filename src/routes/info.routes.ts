import { Router } from 'express';
import infoController from '../controllers/info.controller';
import { authMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.get('/certificates', infoController.getCertificates);
router.post('/certificates', authMiddleware, requireTabAccess(['settings', 'about']), infoController.createCertificate);
router.put('/certificates/:id', authMiddleware, requireTabAccess(['settings', 'about']), infoController.updateCertificate);
router.delete('/certificates/:id', authMiddleware, requireTabAccess(['settings', 'about']), infoController.deleteCertificate);
router.get('/testimonials', infoController.getTestimonials);
router.get('/faqs', infoController.getFaqs);
router.get('/company-details', infoController.getCompanyDetails);
router.put('/company-details', authMiddleware, requireTabAccess(['settings', 'about']), infoController.updateCompanyDetails);
router.get('/admin/stats', authMiddleware, infoController.getAdminStats);

export default router;
