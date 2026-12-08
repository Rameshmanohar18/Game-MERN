import { Router } from 'express';
import { getCache } from '../infrastructure/cache/RedisCache.js';
import { authRouter } from '../modules/auth/auth.routes.js';
import { mapRouter } from '../modules/maps/map.routes.js';
import { adminUnitRouter, unitRouter } from '../modules/units/unit.routes.js';
import { userRouter } from '../modules/users/user.routes.js';
import { sendSuccess } from '../shared/utils/response.js';

export const apiRouter = Router();

apiRouter.get('/health', (req, res) => {
  sendSuccess(req, res, {
    status: 'ok',
    cacheMode: getCache().mode,
    timestamp: new Date().toISOString(),
  });
});

apiRouter.use('/auth', authRouter);
apiRouter.use('/users', userRouter);
apiRouter.use('/units', unitRouter);
apiRouter.use('/admin/units', adminUnitRouter);
apiRouter.use('/maps', mapRouter);
