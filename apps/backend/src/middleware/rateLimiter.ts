import type { NextFunction, Request, Response } from 'express';
import { getCache } from '../infrastructure/cache/RedisCache.js';
import { Errors } from '../shared/errors/AppError.js';

export function rateLimiter(options: { windowSeconds: number; maxRequests: number; prefix: string }) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const key = `ratelimit:${options.prefix}:${req.ip ?? 'unknown'}`;
      const count = await getCache().increment(key, options.windowSeconds);
      res.setHeader('X-RateLimit-Limit', String(options.maxRequests));
      res.setHeader('X-RateLimit-Remaining', String(Math.max(0, options.maxRequests - count)));

      if (count > options.maxRequests) {
        next(Errors.tooManyRequests());
        return;
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}
