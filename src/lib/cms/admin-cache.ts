// Lightweight in-memory stale-while-revalidate cache for Admin CMS tabs
// Prevents blank loading spinners when switching between sidebar tabs.

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const DEFAULT_TTL_MS = 30_000; // 30 seconds
const store = new Map<string, CacheEntry<unknown>>();

export function getCachedAdminData<T>(
  key: string,
  ttlMs: number = DEFAULT_TTL_MS
): { data: T | null; isStale: boolean } {
  const entry = store.get(key) as CacheEntry<T> | undefined;
  if (!entry) return { data: null, isStale: true };
  const isStale = Date.now() - entry.timestamp > ttlMs;
  return { data: entry.data, isStale };
}

export function setCachedAdminData<T>(key: string, data: T): void {
  store.set(key, { data, timestamp: Date.now() });
}

export function invalidateAdminCache(prefix?: string): void {
  if (!prefix) {
    store.clear();
    return;
  }
  for (const key of store.keys()) {
    if (key.startsWith(prefix)) {
      store.delete(key);
    }
  }
}
