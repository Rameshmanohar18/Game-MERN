import {
  createUnitSchema,
  updateUnitSchema,
  updateUnitStatusSchema,
} from '@battle-simulator/validation';
import { Router } from 'express';
import { authenticate, optionalAuthenticate } from '../../middleware/authenticate.js';
import { authorize } from '../../middleware/authorize.js';
import { validateRequest } from '../../middleware/validateRequest.js';
import { unitController } from './unit.controller.js';

export const unitRouter = Router();
export const adminUnitRouter = Router();

unitRouter.get('/', optionalAuthenticate, (req, res, next) =>
  unitController.listUnits(req, res, next),
);
unitRouter.get('/categories', (req, res, next) =>
  unitController.listCategories(req, res, next),
);
unitRouter.get('/:type', (req, res, next) => unitController.getByType(req, res, next));

adminUnitRouter.post(
  '/',
  authenticate,
  authorize('admin'),
  validateRequest(createUnitSchema),
  (req, res, next) => unitController.createUnit(req, res, next),
);
adminUnitRouter.patch(
  '/:id',
  authenticate,
  authorize('admin'),
  validateRequest(updateUnitSchema),
  (req, res, next) => unitController.updateUnit(req, res, next),
);
adminUnitRouter.patch(
  '/:id/status',
  authenticate,
  authorize('admin'),
  validateRequest(updateUnitStatusSchema),
  (req, res, next) => unitController.updateUnitStatus(req, res, next),
);
