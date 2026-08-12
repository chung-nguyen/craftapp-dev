import { createHash } from "node:crypto";
import { access, chmod, mkdir, rename, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import ffmpegStaticPath from "ffmpeg-static";
import ffprobeStaticPath from "@derhuerst/ffprobe-static";

const execFileAsync = promisify(execFile);
let ytDlpPromise: Promise<string> | null = null;
let mediaToolsPromise: Promise<{ ffmpegPath: string; ffprobePath: string }> | null = null;

function releaseAsset() {
  if (process.platform === "win32") return "yt-dlp.exe";
  if (process.platform === "darwin") return "yt-dlp_macos";
  if (process.platform === "linux" && process.arch === "arm64") return "yt-dlp_linux_aarch64";
  if (process.platform === "linux" && process.arch === "x64") return "yt-dlp_linux";
  throw new Error(`Unsupported server platform: ${process.platform}/${process.arch}`);
}

async function isHealthy(binaryPath: string) {
  try {
    await access(binaryPath, constants.X_OK);
    // The self-contained macOS build can spend several seconds warming its
    // PyInstaller runtime on first launch, especially on CI and fresh hosts.
    await execFileAsync(binaryPath, ["--version"], { timeout: 30_000 });
    return true;
  } catch {
    return false;
  }
}

async function downloadWithRetry(url: string, attempts = 3) {
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, { redirect: "follow", cache: "no-store" });
      if (!response.ok) throw new Error(`Download failed with HTTP ${response.status}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
    }
  }
  throw lastError;
}

async function installYtDlp(binaryPath: string) {
  const asset = releaseAsset();
  const releaseBase = "https://github.com/yt-dlp/yt-dlp/releases/latest/download";
  const [binary, checksums] = await Promise.all([
    downloadWithRetry(`${releaseBase}/${asset}`),
    downloadWithRetry(`${releaseBase}/SHA2-256SUMS`),
  ]);

  const checksumLine = checksums
    .toString("utf8")
    .split("\n")
    .find((line) => line.trim().endsWith(` ${asset}`));
  if (!checksumLine) throw new Error("Could not verify the yt-dlp release checksum.");

  const expected = checksumLine.trim().split(/\s+/)[0].toLowerCase();
  const actual = createHash("sha256").update(binary).digest("hex");
  if (actual !== expected) throw new Error("yt-dlp checksum verification failed.");

  await mkdir(path.dirname(binaryPath), { recursive: true });
  const temporaryPath = `${binaryPath}.${process.pid}.download`;
  await writeFile(temporaryPath, binary, { mode: 0o755 });
  await chmod(temporaryPath, 0o755);
  await rename(temporaryPath, binaryPath);

  if (!(await isHealthy(binaryPath))) throw new Error("The installed yt-dlp binary failed its health check.");
  return binaryPath;
}

export async function getYtDlpPath() {
  if (!ytDlpPromise) {
    ytDlpPromise = (async () => {
      const configuredPath = process.env.YT_DLP_PATH;
      if (configuredPath) {
        if (!(await isHealthy(configuredPath))) throw new Error("YT_DLP_PATH does not point to a working yt-dlp binary.");
        return configuredPath;
      }

      const asset = releaseAsset();
      const binaryPath = path.join(tmpdir(), "craftapp-video-downloader", "bin", asset);
      if (await isHealthy(binaryPath)) return binaryPath;
      return installYtDlp(binaryPath);
    })().catch((error) => {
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
    mediaToolsPromise = (async () => {
      const ffmpegPath = process.env.FFMPEG_PATH || ffmpegStaticPath;
      const ffprobePath = process.env.FFPROBE_PATH || ffprobeStaticPath;
      if (!ffmpegPath || !ffprobePath) throw new Error("No compatible ffmpeg/ffprobe binaries are available for this platform.");

      const [ffmpegHealthy, ffprobeHealthy] = await Promise.all([
        execFileAsync(ffmpegPath, ["-version"], { timeout: 30_000 }).then(() => true).catch(() => false),
        execFileAsync(ffprobePath, ["-version"], { timeout: 30_000 }).then(() => true).catch(() => false),
      ]);
      if (!ffmpegHealthy || !ffprobeHealthy) throw new Error("The bundled ffmpeg dependencies failed their health checks.");
      return { ffmpegPath, ffprobePath };
    })().catch((error) => {
      mediaToolsPromise = null;
      throw error;
    });
  }
  return mediaToolsPromise;
}
