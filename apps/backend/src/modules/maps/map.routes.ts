import { createMapSchema, updateMapSchema } from '@battle-simulator/validation';
import { Router } from 'express';
import { authenticate, optionalAuthenticate } from '../../middleware/authenticate.js';
import { validateRequest } from '../../middleware/validateRequest.js';
import { mapController } from './map.controller.js';

export const mapRouter = Router();

mapRouter.get('/', optionalAuthenticate, (req, res, next) =>
  mapController.listMaps(req, res, next),
);
mapRouter.post('/', authenticate, validateRequest(createMapSchema), (req, res, next) =>
  mapController.createMap(req, res, next),
);
mapRouter.get('/:id', optionalAuthenticate, (req, res, next) =>
  mapController.getMap(req, res, next),
);
mapRouter.patch('/:id', authenticate, validateRequest(updateMapSchema), (req, res, next) =>
  mapController.updateMap(req, res, next),
);
mapRouter.delete('/:id', authenticate, (req, res, next) =>
  mapController.deleteMap(req, res, next),
);
mapRouter.post('/:id/duplicate', authenticate, (req, res, next) =>
  mapController.duplicateMap(req, res, next),
);
