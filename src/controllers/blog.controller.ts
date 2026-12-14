import { Request, Response, NextFunction } from 'express';
import infoService from '../services/info.service';
import { successResponse } from '../utils/response.util';

export class BlogController {
  getBlogs = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const blogs = await infoService.getBlogs();
      return successResponse(res, blogs);
    } catch (error) {
      next(error);
    }
  };

  createBlog = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const blog = await infoService.createBlog(req.body);
      return successResponse(res, blog, 'Veterinary article published successfully', 201);
    } catch (error) {
      next(error);
    }
  };

  updateBlog = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const blog = await infoService.updateBlog(String(req.params.id), req.body);
      return successResponse(res, blog, 'Veterinary article updated successfully');
    } catch (error) {
      next(error);
    }
  };

  deleteBlog = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await infoService.deleteBlog(String(req.params.id));
      return successResponse(res, null, 'Veterinary article deleted successfully');
    } catch (error) {
      next(error);
    }
  };
}

export default new BlogController();
