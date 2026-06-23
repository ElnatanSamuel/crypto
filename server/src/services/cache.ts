import NodeCache from 'node-cache';

export class CacheService {
  private cache: NodeCache;

  constructor(ttlSeconds: number = 60) {
    this.cache = new NodeCache({
      stdTTL: ttlSeconds,
      checkperiod: ttlSeconds * 0.5,
      useClones: false,
    });
  }

  get<T>(key: string): T | undefined {
    return this.cache.get<T>(key);
  }

  set<T>(key: string, value: T, ttl?: number): void {
    if (ttl !== undefined) {
      this.cache.set(key, value, ttl);
    } else {
      this.cache.set(key, value);
    }
  }

  del(key: string): void {
    this.cache.del(key);
  }

  flush(): void {
    this.cache.flushAll();
  }

  getStats() {
    return this.cache.getStats();
  }

  getTtl(key: string): number | undefined {
    return this.cache.getTtl(key);
  }
}

export const priceCache = new CacheService(60); // 1 min for prices
export const marketCache = new CacheService(120); // 2 min for market data
export const newsCache = new CacheService(300); // 5 min for news
export const trendingCache = new CacheService(300); // 5 min for trending
