import { Router } from 'express';
import blogController from '../controllers/blog.controller';

const router = Router();

router.get('/', blogController.getBlogs);
router.post('/', blogController.createBlog);
router.put('/:id', blogController.updateBlog);
router.delete('/:id', blogController.deleteBlog);

export default router;
