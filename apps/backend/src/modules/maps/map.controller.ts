import type { NextFunction, Request, Response } from 'express';
import type { CreateMapInput, UpdateMapInput } from '@battle-simulator/validation';
import { getParam } from '../../shared/utils/request.js';
import { sendSuccess } from '../../shared/utils/response.js';
import { mapService } from './map.service.js';

export class MapController {
  async listMaps(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const maps = await mapService.listMaps(req.user?.id);
      sendSuccess(req, res, { maps });
    } catch (err) {
      next(err);
    }
  }

  async createMap(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const map = await mapService.createMap(req.user!.id, req.body as CreateMapInput);
      sendSuccess(req, res, { map }, 201);
    } catch (err) {
      next(err);
    }
  }

  async getMap(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const requester = req.user ? { id: req.user.id, role: req.user.role } : undefined;
      const map = await mapService.getMap(getParam(req.params.id), requester);
      sendSuccess(req, res, { map });
    } catch (err) {
      next(err);
    }
  }

  async updateMap(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const map = await mapService.updateMap(
        getParam(req.params.id),
        { id: req.user!.id, role: req.user!.role },
        req.body as UpdateMapInput,
      );
      sendSuccess(req, res, { map });
    } catch (err) {
      next(err);
    }
  }

  async deleteMap(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await mapService.deleteMap(getParam(req.params.id), {
        id: req.user!.id,
        role: req.user!.role,
      });
      sendSuccess(req, res, { deleted: true });
    } catch (err) {
      next(err);
    }
  }

  async duplicateMap(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const map = await mapService.duplicateMap(getParam(req.params.id), {
        id: req.user!.id,
        role: req.user!.role,
      });
      sendSuccess(req, res, { map }, 201);
    } catch (err) {
      next(err);
    }
  }
}

export const mapController = new MapController();
