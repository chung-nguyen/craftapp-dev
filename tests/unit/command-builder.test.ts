import { describe, expect, it } from "vitest";
import { buildDownloadArguments } from "../../src/lib/video-downloader/command-builder";
import type { CreateDownloadInput } from "../../src/lib/video-downloader/types";

function input(overrides: Partial<CreateDownloadInput> = {}): CreateDownloadInput {
  return {
    url: "https://example.com/watch?v=video",
    format: "MP4",
    quality: "Best quality",
    ...overrides,
  };
}

describe("buildDownloadArguments", () => {
  it("builds a structured best-quality MP4 command", () => {
    const args = buildDownloadArguments(input(), "/tmp/job/video.%(ext)s");

    expect(args).toContain("--newline");
    expect(args).toContain("--no-playlist");
    expect(args).toEqual(expect.arrayContaining(["--max-filesize", "500M", "--socket-timeout", "30"]));
    expect(args).toContain("--merge-output-format");
    expect(args).toContain("bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best");
    expect(args.slice(-2)).toEqual(["--", "https://example.com/watch?v=video"]);
  });

  it.each([
    ["1080p", 1080],
    ["720p", 720],
    ["480p", 480],
  ] as const)("caps %s downloads at %i pixels and keeps a metadata-free fallback", (quality, height) => {
    const args = buildDownloadArguments(input({ quality }), "/tmp/video.%(ext)s");
    const selector = args.at(args.indexOf("--format") + 1);

    expect(selector).toContain(`height<=${height}`);
    expect(selector).toContain("/best[ext=mp4]/best");
  });

  it("uses yt-dlp audio extraction arguments for MP3", () => {
    const args = buildDownloadArguments(input({ format: "MP3" }), "/tmp/video.%(ext)s");

    expect(args).toEqual(expect.arrayContaining([
      "--extract-audio",
      "--audio-format",
      "mp3",
      "--audio-quality",
      "0",
    ]));
    expect(args).not.toContain("--merge-output-format");
  });

  it("keeps an untrusted URL in one argument after the option terminator", () => {
    const untrustedUrl = "https://example.com/video;touch%20/tmp/pwned";
    const args = buildDownloadArguments(input({ url: untrustedUrl }), "/tmp/video.%(ext)s");

    expect(args.at(-2)).toBe("--");
    expect(args.at(-1)).toBe(untrustedUrl);
    expect(args).not.toContain("touch");
  });

  it("accepts a validated file-size override", () => {
    process.env.VIDEO_DOWNLOAD_MAX_FILESIZE = "750m";
    const args = buildDownloadArguments(input(), "/tmp/video.%(ext)s");
    delete process.env.VIDEO_DOWNLOAD_MAX_FILESIZE;

    expect(args.slice(args.indexOf("--max-filesize"), args.indexOf("--max-filesize") + 2)).toEqual(["--max-filesize", "750M"]);
  });

  it("ignores an invalid file-size override", () => {
    process.env.VIDEO_DOWNLOAD_MAX_FILESIZE = "--no-limit";
    const args = buildDownloadArguments(input(), "/tmp/video.%(ext)s");
    delete process.env.VIDEO_DOWNLOAD_MAX_FILESIZE;

    expect(args.at(args.indexOf("--max-filesize") + 1)).toBe("500M");
  });
});
