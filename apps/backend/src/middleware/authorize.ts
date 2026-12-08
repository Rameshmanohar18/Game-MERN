import type { UserRole } from '@battle-simulator/game-contracts';
import type { NextFunction, Request, Response } from 'express';
import { Errors } from '../shared/errors/AppError.js';

export function authorize(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(Errors.unauthorized());
      return;
    }
    if (!allowedRoles.includes(req.user.role)) {
      next(Errors.forbidden('You do not have permission to perform this action'));
      return;
    }
    next();
  };
}
