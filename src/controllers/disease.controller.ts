import { Request, Response, NextFunction } from 'express';
import infoService from '../services/info.service';
import { successResponse } from '../utils/response.util';

export class DiseaseController {
  getDiseases = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const diseases = await infoService.getDiseases();
      return successResponse(res, diseases);
    } catch (error) {
      next(error);
    }
  };

  createDisease = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const disease = await infoService.createDisease(req.body);
      return res.status(201).json({
        success: true,
        message: 'Disease solution added successfully',
        data: disease,
      });
    } catch (error) {
      next(error);
    }
  };

  updateDisease = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const updated = await infoService.updateDisease(req.params.id, req.body);
      return res.json({
        success: true,
        message: 'Disease solution updated successfully',
        data: updated,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteDisease = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await infoService.deleteDisease(req.params.id);
      return res.json({
        success: true,
        message: 'Disease solution deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  };
}

export default new DiseaseController();
