import type { NextFunction, Request, Response } from 'express';
import type { LoginInput, RegisterInput } from '@battle-simulator/validation';
import { env } from '../../config/env.js';
import { Errors } from '../../shared/errors/AppError.js';
import { sendSuccess } from '../../shared/utils/response.js';
import { authService } from './auth.service.js';
import { getRefreshCookieOptions, REFRESH_COOKIE_NAME } from './token.service.js';

function assertSameOriginIfBrowser(req: Request): void {
  const origin = req.header('origin');
  if (origin && origin !== env.FRONTEND_URL) {
    throw Errors.forbidden('Cross-origin cookie request rejected');
  }
}

export class AuthController {
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.register(req.body as RegisterInput);
      res.cookie(REFRESH_COOKIE_NAME, result.refreshToken, getRefreshCookieOptions());
      sendSuccess(req, res, result.auth, 201);
    } catch (err) {
      next(err);
    }
  }

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.login(req.body as LoginInput);
      res.cookie(REFRESH_COOKIE_NAME, result.refreshToken, getRefreshCookieOptions());
      sendSuccess(req, res, result.auth);
    } catch (err) {
      next(err);
    }
  }

  async refresh(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      assertSameOriginIfBrowser(req);
      const token = req.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
      if (!token) {
        throw Errors.unauthorized('Refresh token cookie is missing');
      }
      const result = await authService.refreshSession(token);
      res.cookie(REFRESH_COOKIE_NAME, result.refreshToken, getRefreshCookieOptions());
      sendSuccess(req, res, result.auth);
    } catch (err) {
      next(err);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      assertSameOriginIfBrowser(req);
      const token = req.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
      await authService.logout(token);
      res.clearCookie(REFRESH_COOKIE_NAME, { path: '/api/v1/auth' });
      sendSuccess(req, res, { loggedOut: true });
    } catch (err) {
      next(err);
    }
  }

  async me(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = await authService.getCurrentUser(req.user!.id);
      sendSuccess(req, res, { user });
    } catch (err) {
      next(err);
    }
  }
}

export const authController = new AuthController();
