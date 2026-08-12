import { describe, expect, it, vi } from "vitest";

vi.mock("../../src/lib/video-downloader/dependency-manager", () => ({
  getYtDlpPath: () => new Promise<string>(() => undefined),
  getMediaToolPaths: () => new Promise<{ ffmpegPath: string; ffprobePath: string }>(() => undefined),
}));

import {
  cancelDownload,
  createDownload,
  getDownloadRuntimeStats,
} from "../../src/lib/video-downloader/download-service";

describe("download queue", () => {
  it("starts only the configured number of jobs concurrently", () => {
    const input = {
      url: "https://youtube.com/watch?v=queue-test",
      format: "MP4" as const,
      quality: "720p" as const,
    };
    const jobs = [createDownload(input), createDownload(input), createDownload(input)];

    expect(getDownloadRuntimeStats()).toMatchObject({
      active: 2,
      pending: 1,
      jobs: 3,
      maxConcurrent: 2,
    });

    for (const job of jobs) cancelDownload(job.id);
    expect(getDownloadRuntimeStats().pending).toBe(0);
  });
});
