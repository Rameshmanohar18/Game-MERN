import type { ApiErrorResponse } from '@battle-simulator/game-contracts';
import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { AppError } from '../shared/errors/AppError.js';

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  let statusCode = 500;
  let code = 'INTERNAL_ERROR';
  let message = 'An unexpected error occurred';
  let details: Array<{ field?: string; message: string }> | undefined;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    code = err.code;
    message = err.message;
    details = err.details;
  } else if (err instanceof mongoose.Error.CastError) {
    statusCode = 400;
    code = 'INVALID_ID';
    message = `Invalid ${err.path} identifier`;
  } else if (err instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    code = 'VALIDATION_ERROR';
    message = 'Database validation failed';
    details = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }));
  } else if (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as { code: number }).code === 11000
  ) {
    statusCode = 409;
    code = 'DUPLICATE_KEY';
    message = 'A record with that unique value already exists';
  }

  if (statusCode >= 500 && process.env.NODE_ENV !== 'test') {
    console.error('Unhandled error:', err);
  }

  const body: ApiErrorResponse = {
    success: false,
    error: {
      code,
      message,
      ...(details ? { details } : {}),
    },
    meta: {
      requestId: req.requestId ?? 'unknown',
    },
  };

  res.status(statusCode).json(body);
}
