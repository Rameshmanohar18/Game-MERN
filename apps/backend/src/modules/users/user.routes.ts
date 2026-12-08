import { updateProfileSchema } from '@battle-simulator/validation';
import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { validateRequest } from '../../middleware/validateRequest.js';
import { userController } from './user.controller.js';

export const userRouter = Router();

userRouter.get('/me', authenticate, (req, res, next) => userController.getMe(req, res, next));
userRouter.patch(
  '/me',
  authenticate,
  validateRequest(updateProfileSchema),
  (req, res, next) => userController.updateMe(req, res, next),
);
userRouter.get('/me/stats', authenticate, (req, res, next) => userController.getMyStats(req, res, next));
userRouter.get('/:id', (req, res, next) => userController.getPublicProfile(req, res, next));
