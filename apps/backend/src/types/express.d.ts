import type { UserRole } from '@battle-simulator/game-contracts';

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
      user?: {
        id: string;
        email: string;
        role: UserRole;
      };
    }
  }
}

export {};
