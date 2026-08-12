import { describe, expect, it } from "vitest";
import { parseDownloadInput } from "../../src/lib/video-downloader/download-service";

const validRequest = {
  url: "https://www.youtube.com/watch?v=abc123",
  format: "MP4",
  quality: "1080p",
} as const;

describe("parseDownloadInput", () => {
  it("normalizes a supported request", () => {
    expect(parseDownloadInput(validRequest)).toEqual(validRequest);
  });

  it.each([
    null,
    {},
    { ...validRequest, url: "not a url" },
    { ...validRequest, url: "file:///etc/passwd" },
    { ...validRequest, url: "https://user:secret@example.com/video" },
    { ...validRequest, url: "http://localhost/video" },
    { ...validRequest, url: "http://127.0.0.1/video" },
    { ...validRequest, url: "http://10.2.3.4/video" },
    { ...validRequest, url: "http://172.20.1.2/video" },
    { ...validRequest, url: "http://192.168.1.8/video" },
    { ...validRequest, url: "http://169.254.1.1/video" },
    { ...validRequest, url: "http://[::1]/video" },
    { ...validRequest, url: "http://[fd00::1]/video" },
    { ...validRequest, url: "http://[::ffff:127.0.0.1]/video" },
    { ...validRequest, url: "https://example.com/video.mp4" },
    { ...validRequest, url: "https://youtube.com/redirect?q=http://127.0.0.1" },
    { ...validRequest, url: "https://youtube.com/results?search_query=test" },
  ])("rejects an unsafe or malformed request: %j", (request) => {
    expect(() => parseDownloadInput(request)).toThrow();
  });

  it.each([
    "https://youtu.be/abc123",
    "https://youtube.com/shorts/abc123",
    "https://www.tiktok.com/@creator/video/123456",
    "https://vm.tiktok.com/ZM123456/",
    "https://www.instagram.com/reel/ABC123/",
    "https://x.com/creator/status/123456",
    "https://vimeo.com/123456",
  ])("allows a recognized media URL: %s", (url) => {
    expect(parseDownloadInput({ ...validRequest, url }).url).toBe(url);
  });

  it.each([
    { ...validRequest, format: "AVI" },
    { ...validRequest, quality: "4K" },
    { ...validRequest, quality: "" },
  ])("rejects unsupported output settings: %j", (request) => {
    expect(() => parseDownloadInput(request)).toThrow();
  });
});
