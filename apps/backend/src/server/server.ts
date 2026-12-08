import { env } from '../config/env.js';
import { initCache } from '../infrastructure/cache/RedisCache.js';
import { createApp } from './app.js';
import { connectDatabase } from './database.js';
import { registerGracefulShutdown } from './gracefulShutdown.js';
import { seedDatabase } from './seed.js';

async function bootstrap(): Promise<void> {
  await connectDatabase(env.MONGODB_URI);
  const cache = await initCache();

  if (env.NODE_ENV === 'development') {
    await seedDatabase();
  }

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    console.info(
      `Battle Simulator backend listening on http://localhost:${env.PORT} (cache: ${cache.mode})`,
    );
  });

  registerGracefulShutdown(server);
}

bootstrap().catch((err) => {
  console.error('Failed to start backend server:', err);
  process.exit(1);
});
