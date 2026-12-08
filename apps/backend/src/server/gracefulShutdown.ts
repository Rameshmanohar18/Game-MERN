import type { Server } from 'node:http';
import { getCache } from '../infrastructure/cache/RedisCache.js';
import { disconnectDatabase } from './database.js';

export function registerGracefulShutdown(server: Server): void {
  const shutdown = async (signal: string) => {
    console.info(`Received ${signal}, shutting down gracefully...`);
    server.close(async () => {
      await getCache().disconnect();
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}
