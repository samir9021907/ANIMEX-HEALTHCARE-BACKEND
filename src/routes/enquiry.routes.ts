import { Router } from 'express';
import enquiryController from '../controllers/enquiry.controller';

const router = Router();

router.get('/', enquiryController.getAllEnquiries);
router.post('/', enquiryController.createEnquiry);
router.patch('/:id', enquiryController.updateEnquiryStatus);
router.delete('/:id', enquiryController.deleteEnquiry);

export default router;
