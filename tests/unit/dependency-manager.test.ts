import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { getLocalBinaryDirectory } from "../../src/lib/video-downloader/dependency-manager";

describe("local dependency paths", () => {
  afterEach(() => delete process.env.VIDEO_DOWNLOADER_BIN_DIR);

  it("uses a platform-specific project directory by default", () => {
    expect(getLocalBinaryDirectory()).toBe(
      path.join(process.cwd(), ".local", "bin", `${process.platform}-${process.arch}`),
    );
  });

  it("accepts an explicit local binary directory", () => {
    process.env.VIDEO_DOWNLOADER_BIN_DIR = "./custom-video-bin";
    expect(getLocalBinaryDirectory()).toBe(path.resolve("./custom-video-bin"));
  });
});
