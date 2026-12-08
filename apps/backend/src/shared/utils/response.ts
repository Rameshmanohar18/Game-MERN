import type { Request, Response } from 'express';
import type { ApiMeta, ApiSuccessResponse } from '@battle-simulator/game-contracts';

export function sendSuccess<T>(
  req: Request,
  res: Response,
  data: T,
  statusCode = 200,
  extraMeta?: Partial<ApiMeta>,
): Response<ApiSuccessResponse<T>> {
  const payload: ApiSuccessResponse<T> = {
    success: true,
    data,
    meta: {
      requestId: req.requestId ?? 'unknown',
      ...extraMeta,
    },
  };
  return res.status(statusCode).json(payload);
}
