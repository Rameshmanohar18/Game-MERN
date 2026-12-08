import type { NextFunction, Request, Response } from 'express';
import type { ZodSchema } from 'zod';
import { AppError } from '../shared/errors/AppError.js';

export function validateRequest<T>(schema: ZodSchema<T>, source: 'body' | 'query' | 'params' = 'body') {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join('.') || undefined,
        message: issue.message,
      }));
      next(new AppError(400, 'VALIDATION_ERROR', 'Validation failed', details));
      return;
    }

    if (source === 'body') {
      req.body = result.data;
    }
    next();
  };
}
