import type { NextFunction, Request, Response } from 'express';
import type { UpdateProfileInput } from '@battle-simulator/validation';
import { getParam } from '../../shared/utils/request.js';
import { sendSuccess } from '../../shared/utils/response.js';
import { userService } from './user.service.js';

export class UserController {
  async getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = await userService.getOwnProfile(req.user!.id);
      sendSuccess(req, res, { user });
    } catch (err) {
      next(err);
    }
  }

  async updateMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = await userService.updateOwnProfile(req.user!.id, req.body as UpdateProfileInput);
      sendSuccess(req, res, { user });
    } catch (err) {
      next(err);
    }
  }

  async getPublicProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const profile = await userService.getPublicProfile(getParam(req.params.id));
      sendSuccess(req, res, { user: profile });
    } catch (err) {
      next(err);
    }
  }

  async getMyStats(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const stats = await userService.getOwnStats(req.user!.id);
      sendSuccess(req, res, { stats });
    } catch (err) {
      next(err);
    }
  }
}

export const userController = new UserController();
