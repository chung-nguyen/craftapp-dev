import { createDownload, DownloadCapacityError, parseDownloadInput } from "@/lib/video-downloader/download-service";
import { checkRateLimit, rateLimitKey } from "@/lib/video-downloader/rate-limiter";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rateLimit = checkRateLimit(rateLimitKey(request, process.env.VIDEO_DOWNLOAD_TRUST_PROXY === "true"), {
    limit: Number.parseInt(process.env.VIDEO_DOWNLOAD_RATE_LIMIT ?? "10", 10) || 10,
  });
  const rateHeaders = {
    "X-RateLimit-Limit": String(rateLimit.limit),
    "X-RateLimit-Remaining": String(rateLimit.remaining),
  };
  if (!rateLimit.allowed) {
    return Response.json(
      { error: "Too many download requests. Please try again shortly." },
      { status: 429, headers: { ...rateHeaders, "Retry-After": String(rateLimit.retryAfterSeconds) } },
    );
  }

  try {
    const input = parseDownloadInput(await request.json());
    return Response.json(createDownload(input), { status: 202, headers: rateHeaders });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Invalid download request." },
      { status: error instanceof DownloadCapacityError ? 503 : 400, headers: rateHeaders },
    );
  }
}
