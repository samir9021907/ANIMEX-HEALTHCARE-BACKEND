import { Response, NextFunction } from 'express';
import orderService from '../services/order.service';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { successResponse } from '../utils/response.util';

export class OrderController {
  getAllOrders = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const orders = await orderService.getOrders(req.user!);
      return successResponse(res, orders);
    } catch (error) {
      next(error);
    }
  };

  getOrderById = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const order = await orderService.getOrderById(String(req.params.id), req.user!);
      return successResponse(res, order);
    } catch (error) {
      next(error);
    }
  };

  createOrder = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const order = await orderService.createOrder(req.body || {}, req.user!);
      return successResponse(res, order, 'Order created successfully.', 201);
    } catch (error) {
      next(error);
    }
  };

  updateOrder = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const order = await orderService.updateOrder(String(req.params.id), req.body || {}, req.user!);
      return successResponse(res, order, 'Order updated successfully.');
    } catch (error) {
      next(error);
    }
  };

  deleteOrder = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      await orderService.deleteOrder(String(req.params.id));
      return successResponse(res, null, 'Order deleted successfully.');
    } catch (error) {
      next(error);
    }
  };
}

export default new OrderController();
