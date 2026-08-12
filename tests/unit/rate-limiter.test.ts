import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, rateLimitKey, resetRateLimitsForTests } from "../../src/lib/video-downloader/rate-limiter";

describe("download rate limiter", () => {
  beforeEach(() => resetRateLimitsForTests());

  it("allows requests through the configured limit, then rejects", () => {
    expect(checkRateLimit("client", { limit: 2, now: 1_000 }).allowed).toBe(true);
    expect(checkRateLimit("client", { limit: 2, now: 1_001 }).allowed).toBe(true);
    const rejected = checkRateLimit("client", { limit: 2, now: 1_002 });

    expect(rejected).toMatchObject({ allowed: false, remaining: 0 });
    expect(rejected.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("opens a new window after expiry", () => {
    checkRateLimit("client", { limit: 1, windowMs: 500, now: 1_000 });
    expect(checkRateLimit("client", { limit: 1, windowMs: 500, now: 1_100 }).allowed).toBe(false);
    expect(checkRateLimit("client", { limit: 1, windowMs: 500, now: 1_500 }).allowed).toBe(true);
  });

  it("prefers the first forwarded IP and falls back safely", () => {
    expect(rateLimitKey(new Request("https://app.test", { headers: { "x-forwarded-for": "203.0.113.5, 10.0.0.1" } }), true)).toBe("203.0.113.5");
    expect(rateLimitKey(new Request("https://app.test", { headers: { "x-forwarded-for": "203.0.113.5" } }))).toBe("anonymous");
    expect(rateLimitKey(new Request("https://app.test"))).toBe("anonymous");
  });
});
