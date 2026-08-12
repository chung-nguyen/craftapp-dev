import { access } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
let ytDlpPromise: Promise<string> | null = null;
let mediaToolsPromise: Promise<{ ffmpegPath: string; ffprobePath: string }> | null = null;

function platformDirectory() {
  return `${process.platform}-${process.arch}`;
}

function executableName(name: string) {
  return process.platform === "win32" ? `${name}.exe` : name;
}

export function getLocalBinaryDirectory() {
  return process.env.VIDEO_DOWNLOADER_BIN_DIR
    ? path.resolve(process.env.VIDEO_DOWNLOADER_BIN_DIR)
    : path.join(process.cwd(), ".local", "bin", platformDirectory());
}

async function assertHealthy(binaryPath: string, versionArgs: string[], label: string) {
  try {
    await access(binaryPath, constants.X_OK);
    await execFileAsync(binaryPath, versionArgs, { timeout: 30_000 });
    return binaryPath;
  } catch {
    throw new Error(
      `${label} is missing or unhealthy at ${binaryPath}. Run \`npm run dependencies:setup\` before starting the downloader.`,
    );
  }
}

export async function getYtDlpPath() {
  if (!ytDlpPromise) {
    const binaryPath = process.env.YT_DLP_PATH
      ? path.resolve(process.env.YT_DLP_PATH)
      : path.join(getLocalBinaryDirectory(), executableName("yt-dlp"));
    ytDlpPromise = assertHealthy(binaryPath, ["--version"], "yt-dlp").catch((error) => {
      ytDlpPromise = null;
      throw error;
    });
  }
  return ytDlpPromise;
}

export async function readInstalledYtDlpVersion() {
  const binaryPath = await getYtDlpPath();
  const { stdout } = await execFileAsync(binaryPath, ["--version"], { timeout: 30_000 });
  return stdout.trim();
}

export async function getMediaToolPaths() {
  if (!mediaToolsPromise) {
    const localDirectory = getLocalBinaryDirectory();
    const ffmpegPath = process.env.FFMPEG_PATH
      ? path.resolve(process.env.FFMPEG_PATH)
      : path.join(localDirectory, executableName("ffmpeg"));
    const ffprobePath = process.env.FFPROBE_PATH
      ? path.resolve(process.env.FFPROBE_PATH)
      : path.join(localDirectory, executableName("ffprobe"));

    mediaToolsPromise = Promise.all([
      assertHealthy(ffmpegPath, ["-version"], "ffmpeg"),
      assertHealthy(ffprobePath, ["-version"], "ffprobe"),
    ]).then(([healthyFfmpegPath, healthyFfprobePath]) => ({
      ffmpegPath: healthyFfmpegPath,
      ffprobePath: healthyFfprobePath,
    })).catch((error) => {
      mediaToolsPromise = null;
      throw error;
    });
  }
  return mediaToolsPromise;
}
