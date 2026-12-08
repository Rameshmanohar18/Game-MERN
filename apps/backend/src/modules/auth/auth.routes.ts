import { loginSchema, registerSchema } from '@battle-simulator/validation';
import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { rateLimiter } from '../../middleware/rateLimiter.js';
import { validateRequest } from '../../middleware/validateRequest.js';
import { authController } from './auth.controller.js';

export const authRouter = Router();

const authLimiter = rateLimiter({
  windowSeconds: 60,
  maxRequests: 30,
  prefix: 'auth',
});

authRouter.post('/register', authLimiter, validateRequest(registerSchema), (req, res, next) =>
  authController.register(req, res, next),
);
authRouter.post('/login', authLimiter, validateRequest(loginSchema), (req, res, next) =>
  authController.login(req, res, next),
);
authRouter.post('/refresh', authLimiter, (req, res, next) =>
  authController.refresh(req, res, next),
);
authRouter.post('/logout', (req, res, next) => authController.logout(req, res, next));
authRouter.get('/me', authenticate, (req, res, next) => authController.me(req, res, next));
