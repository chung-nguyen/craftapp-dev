import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import {
  chmod,
  copyFile,
  mkdir,
  readFile,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const require = createRequire(import.meta.url);
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const platformKey = `${process.platform}-${process.arch}`;
const installDirectory = path.join(projectRoot, ".local", "bin", platformKey);
const executableSuffix = process.platform === "win32" ? ".exe" : "";
const verifyOnly = process.argv.includes("--verify");

function ytDlpAsset() {
  if (process.platform === "win32") return "yt-dlp.exe";
  if (process.platform === "darwin") return "yt-dlp_macos";
  if (process.platform === "linux" && process.arch === "arm64") return "yt-dlp_linux_aarch64";
  if (process.platform === "linux" && process.arch === "x64") return "yt-dlp_linux";
  throw new Error(`Unsupported platform: ${process.platform}/${process.arch}`);
}

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

async function downloadWithRetry(url, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, { redirect: "follow", cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status} while downloading ${url}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, attempt * 500));
    }
  }
  throw lastError;
}

async function installYtDlp(destination) {
  const asset = ytDlpAsset();
  const releaseBase = "https://github.com/yt-dlp/yt-dlp/releases/latest/download";
  const [binary, checksums] = await Promise.all([
    downloadWithRetry(`${releaseBase}/${asset}`),
    downloadWithRetry(`${releaseBase}/SHA2-256SUMS`),
  ]);
  const checksumLine = checksums
    .toString("utf8")
    .split("\n")
    .find((line) => line.trim().endsWith(` ${asset}`));
  if (!checksumLine) throw new Error(`No published checksum found for ${asset}.`);
  const expected = checksumLine.trim().split(/\s+/)[0].toLowerCase();
  const actual = sha256(binary);
  if (actual !== expected) throw new Error(`yt-dlp checksum mismatch: expected ${expected}, received ${actual}.`);
  await atomicWrite(destination, binary);
  return { source: `${releaseBase}/${asset}`, sha256: actual };
}

async function atomicWrite(destination, contents) {
  const temporaryPath = `${destination}.${process.pid}.tmp`;
  await writeFile(temporaryPath, contents, { mode: 0o755 });
  if (process.platform !== "win32") await chmod(temporaryPath, 0o755);
  await rename(temporaryPath, destination);
}

async function atomicCopy(source, destination) {
  const temporaryPath = `${destination}.${process.pid}.tmp`;
  await copyFile(source, temporaryPath);
  if (process.platform !== "win32") await chmod(temporaryPath, 0o755);
  await rename(temporaryPath, destination);
}

async function healthCheck(binaryPath, args, label) {
  try {
    const { stdout, stderr } = await execFileAsync(binaryPath, args, { timeout: 45_000 });
    const version = `${stdout}\n${stderr}`.split("\n").map((line) => line.trim()).find(Boolean) ?? "unknown";
    return version;
  } catch (error) {
    throw new Error(`${label} failed its health check at ${binaryPath}.`, { cause: error });
  }
}

async function fileDigest(filePath) {
  return sha256(await readFile(filePath));
}

async function main() {
  await mkdir(installDirectory, { recursive: true });
  const destinations = {
    ytDlp: path.join(installDirectory, `yt-dlp${executableSuffix}`),
    ffmpeg: path.join(installDirectory, `ffmpeg${executableSuffix}`),
    ffprobe: path.join(installDirectory, `ffprobe${executableSuffix}`),
  };

  let ytDlpMetadata = { source: "existing local file", sha256: await fileDigest(destinations.ytDlp).catch(() => "missing") };
  if (!verifyOnly) {
    const ffmpegSource = require("ffmpeg-static");
    const ffprobeSource = require("@derhuerst/ffprobe-static");
    if (!ffmpegSource || !ffprobeSource) throw new Error("ffmpeg-static packages are not installed for this platform.");
    ytDlpMetadata = await installYtDlp(destinations.ytDlp);
    await Promise.all([
      atomicCopy(ffmpegSource, destinations.ffmpeg),
      atomicCopy(ffprobeSource, destinations.ffprobe),
    ]);
  }

  const [ytDlpVersion, ffmpegVersion, ffprobeVersion] = await Promise.all([
    healthCheck(destinations.ytDlp, ["--version"], "yt-dlp"),
    healthCheck(destinations.ffmpeg, ["-version"], "ffmpeg"),
    healthCheck(destinations.ffprobe, ["-version"], "ffprobe"),
  ]);

  const manifest = {
    platform: platformKey,
    installedAt: new Date().toISOString(),
    binaries: {
      ytDlp: { file: path.basename(destinations.ytDlp), version: ytDlpVersion, ...ytDlpMetadata },
      ffmpeg: { file: path.basename(destinations.ffmpeg), version: ffmpegVersion, sha256: await fileDigest(destinations.ffmpeg) },
      ffprobe: { file: path.basename(destinations.ffprobe), version: ffprobeVersion, sha256: await fileDigest(destinations.ffprobe) },
    },
  };
  await writeFile(path.join(installDirectory, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  process.stdout.write(`${verifyOnly ? "Verified" : "Installed"} local video dependencies in ${installDirectory}\n`);
  process.stdout.write(`yt-dlp: ${ytDlpVersion}\nffmpeg: ${ffmpegVersion}\nffprobe: ${ffprobeVersion}\n`);
}

main().catch(async (error) => {
  await rm(path.join(installDirectory, `yt-dlp${executableSuffix}.${process.pid}.tmp`), { force: true }).catch(() => undefined);
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
});
