import { Router } from 'express';
import blogController from '../controllers/blog.controller';
import { authMiddleware, requireTabAccess } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', blogController.getBlogs);
router.post('/', authMiddleware, requireTabAccess('blogs'), blogController.createBlog);
router.put('/:id', authMiddleware, requireTabAccess('blogs'), blogController.updateBlog);
router.delete('/:id', authMiddleware, requireTabAccess('blogs'), blogController.deleteBlog);

export default router;
