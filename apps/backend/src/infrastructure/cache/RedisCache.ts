import { Redis } from 'ioredis';
import { env } from '../../config/env.js';

export interface CacheClient {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, ttlSeconds?: number): Promise<void>;
  del(key: string): Promise<void>;
  increment(key: string, windowSeconds: number): Promise<number>;
  disconnect(): Promise<void>;
  readonly mode: 'redis' | 'memory';
}

class InMemoryCache implements CacheClient {
  readonly mode = 'memory' as const;
  private store = new Map<string, { value: string; expiresAt?: number }>();

  private purgeIfExpired(key: string): void {
    const entry = this.store.get(key);
    if (entry?.expiresAt !== undefined && Date.now() >= entry.expiresAt) {
      this.store.delete(key);
    }
  }

  async get(key: string): Promise<string | null> {
    this.purgeIfExpired(key);
    return this.store.get(key)?.value ?? null;
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    const expiresAt = ttlSeconds ? Date.now() + ttlSeconds * 1000 : undefined;
    this.store.set(key, { value, expiresAt });
  }

  async del(key: string): Promise<void> {
    this.store.delete(key);
  }

  async increment(key: string, windowSeconds: number): Promise<number> {
    this.purgeIfExpired(key);
    const existing = this.store.get(key);
    const nextVal = existing ? Number(existing.value) + 1 : 1;
    const expiresAt = existing?.expiresAt ?? Date.now() + windowSeconds * 1000;
    this.store.set(key, { value: String(nextVal), expiresAt });
    return nextVal;
  }

  async disconnect(): Promise<void> {
    this.store.clear();
  }
}

class RedisBackedCache implements CacheClient {
  readonly mode = 'redis' as const;

  constructor(private readonly client: Redis) {}

  async get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    if (ttlSeconds) {
      await this.client.set(key, value, 'EX', ttlSeconds);
    } else {
      await this.client.set(key, value);
    }
  }

  async del(key: string): Promise<void> {
    await this.client.del(key);
  }

  async increment(key: string, windowSeconds: number): Promise<number> {
    const count = await this.client.incr(key);
    if (count === 1) {
      await this.client.expire(key, windowSeconds);
    }
    return count;
  }

  async disconnect(): Promise<void> {
    await this.client.quit();
  }
}

let activeCache: CacheClient = new InMemoryCache();

export async function initCache(): Promise<CacheClient> {
  if (!env.REDIS_URL) {
    activeCache = new InMemoryCache();
    return activeCache;
  }

  try {
    const client = new Redis(env.REDIS_URL, {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      connectTimeout: 2000,
    });
    await client.connect();
    await client.ping();
    activeCache = new RedisBackedCache(client);
    return activeCache;
  } catch (err) {
    console.warn(
      'Redis unavailable, falling back to in-memory cache:',
      err instanceof Error ? err.message : String(err),
    );
    activeCache = new InMemoryCache();
    return activeCache;
  }
}

export function getCache(): CacheClient {
  return activeCache;
}
