type RateBucket = {
  startedAt: number;
  count: number;
};

declare global {
  var craftappDownloadRateLimits: Map<string, RateBucket> | undefined;
}

const buckets = globalThis.craftappDownloadRateLimits ?? new Map<string, RateBucket>();
globalThis.craftappDownloadRateLimits = buckets;

export type RateLimitResult = {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
};

export function checkRateLimit(
  key: string,
  options: { limit?: number; windowMs?: number; now?: number } = {},
): RateLimitResult {
  const limit = options.limit ?? 10;
  const windowMs = options.windowMs ?? 60_000;
  const now = options.now ?? Date.now();
  const existing = buckets.get(key);
  const bucket = !existing || now - existing.startedAt >= windowMs
    ? { startedAt: now, count: 0 }
    : existing;

  bucket.count += 1;
  buckets.set(key, bucket);

  if (buckets.size > 5_000) {
    for (const [bucketKey, value] of buckets) {
      if (now - value.startedAt >= windowMs) buckets.delete(bucketKey);
    }
  }

  const retryAfterSeconds = Math.max(1, Math.ceil((bucket.startedAt + windowMs - now) / 1_000));
  return {
    allowed: bucket.count <= limit,
    limit,
    remaining: Math.max(0, limit - bucket.count),
    retryAfterSeconds,
  };
}

export function rateLimitKey(request: Request, trustProxy = false) {
  if (!trustProxy) return "anonymous";
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  return forwarded || realIp || "anonymous";
}

export function resetRateLimitsForTests() {
  buckets.clear();
}
