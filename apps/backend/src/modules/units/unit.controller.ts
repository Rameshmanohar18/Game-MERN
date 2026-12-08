import type { NextFunction, Request, Response } from 'express';
import type {
  CreateUnitInput,
  UpdateUnitInput,
  UpdateUnitStatusInput,
} from '@battle-simulator/validation';
import { getParam } from '../../shared/utils/request.js';
import { sendSuccess } from '../../shared/utils/response.js';
import { unitService } from './unit.service.js';

export class UnitController {
  async listUnits(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const category = typeof req.query.category === 'string' ? req.query.category : undefined;
      const includeDisabled =
        req.query.includeDisabled === 'true' && req.user?.role === 'admin';
      const units = await unitService.listUnits({ category, includeDisabled });
      sendSuccess(req, res, { units });
    } catch (err) {
      next(err);
    }
  }

  async listCategories(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const categories = unitService.getCategories();
      sendSuccess(req, res, { categories });
    } catch (err) {
      next(err);
    }
  }

  async getByType(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const unit = await unitService.getUnitByType(getParam(req.params.type));
      sendSuccess(req, res, { unit });
    } catch (err) {
      next(err);
    }
  }

  async createUnit(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const unit = await unitService.createUnit(req.body as CreateUnitInput);
      sendSuccess(req, res, { unit }, 201);
    } catch (err) {
      next(err);
    }
  }

  async updateUnit(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const unit = await unitService.updateUnit(getParam(req.params.id), req.body as UpdateUnitInput);
      sendSuccess(req, res, { unit });
    } catch (err) {
      next(err);
    }
  }

  async updateUnitStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { enabled } = req.body as UpdateUnitStatusInput;
      const unit = await unitService.updateUnitStatus(getParam(req.params.id), enabled);
      sendSuccess(req, res, { unit });
    } catch (err) {
      next(err);
    }
  }
}

export const unitController = new UnitController();
