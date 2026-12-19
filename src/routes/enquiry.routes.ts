import { Router } from 'express';
import enquiryController from '../controllers/enquiry.controller';
import { authMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.post('/', enquiryController.createEnquiry);
router.get('/', authMiddleware, requireTabAccess(['enquiries', 'subscribers']), enquiryController.getAllEnquiries);
router.patch('/:id', authMiddleware, requireTabAccess('enquiries'), enquiryController.updateEnquiryStatus);
router.delete('/:id', authMiddleware, requireTabAccess(['enquiries', 'subscribers']), enquiryController.deleteEnquiry);

export default router;
