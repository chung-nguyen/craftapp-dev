import { randomUUID } from "node:crypto";
import { spawn, type ChildProcessByStdio } from "node:child_process";
import { mkdir, readdir, rm, stat } from "node:fs/promises";
import { isIP } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import type { Readable } from "node:stream";
import { buildDownloadArguments } from "./command-builder";
import { getMediaToolPaths, getYtDlpPath } from "./dependency-manager";
import type { CreateDownloadInput, DownloadJobView, DownloadStatus } from "./types";

type DownloadJob = CreateDownloadInput & {
  id: string;
  title: string;
  host: string;
  progress: number;
  status: DownloadStatus;
  speed: string | null;
  eta: string | null;
  error: string | null;
  filename: string | null;
  filePath: string | null;
  outputDirectory: string;
  createdAt: string;
  finishedAt: number | null;
  process: ChildProcessByStdio<null, Readable, Readable> | null;
  logs: string[];
  stdoutBuffer: string;
  stderrBuffer: string;
};

type DownloadRuntime = {
  jobs: Map<string, DownloadJob>;
  pending: string[];
  active: number;
  cleanupTimer: ReturnType<typeof setInterval> | null;
};

declare global {
  var craftappVideoRuntime: DownloadRuntime | undefined;
}

const runtime = globalThis.craftappVideoRuntime ?? {
  jobs: new Map<string, DownloadJob>(),
  pending: [],
  active: 0,
  cleanupTimer: null,
};
globalThis.craftappVideoRuntime = runtime;

const defaultAllowedHosts = [
  "youtube.com",
  "youtu.be",
  "youtube-nocookie.com",
  "tiktok.com",
  "instagram.com",
  "facebook.com",
  "fb.watch",
  "x.com",
  "twitter.com",
  "vimeo.com",
];

function positiveInteger(value: string | undefined, fallback: number, maximum: number) {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, maximum) : fallback;
}

const maxConcurrentDownloads = positiveInteger(process.env.VIDEO_DOWNLOAD_CONCURRENCY, 2, 8);
const maxStoredJobs = positiveInteger(process.env.VIDEO_DOWNLOAD_MAX_JOBS, 100, 1_000);
const maxRuntimeMs = positiveInteger(process.env.VIDEO_DOWNLOAD_TIMEOUT_MS, 30 * 60_000, 2 * 60 * 60_000);
const completedTtlMs = positiveInteger(process.env.VIDEO_DOWNLOAD_FILE_TTL_MS, 60 * 60_000, 24 * 60 * 60_000);
const failedTtlMs = Math.min(completedTtlMs, 10 * 60_000);

export class DownloadCapacityError extends Error {
  constructor() {
    super("The download queue is full. Please try again later.");
    this.name = "DownloadCapacityError";
  }
}

function hostMatches(hostname: string, domain: string) {
  return hostname === domain || hostname.endsWith(`.${domain}`);
}

function supportedPath(url: URL) {
  const hostname = url.hostname.toLowerCase();
  const pathname = url.pathname.toLowerCase();
  if (hostMatches(hostname, "youtu.be")) return pathname.length > 1;
  if (hostMatches(hostname, "youtube.com") || hostMatches(hostname, "youtube-nocookie.com")) {
    return pathname === "/watch" || pathname.startsWith("/shorts/") || pathname.startsWith("/live/") || pathname.startsWith("/embed/");
  }
  if (hostMatches(hostname, "tiktok.com")) {
    if (hostname === "vm.tiktok.com" || hostname === "vt.tiktok.com") return pathname.length > 1;
    return /\/(?:@[^/]+\/video|v)\//.test(pathname);
  }
  if (hostMatches(hostname, "instagram.com")) return /^\/(?:reel|reels|p|tv)\//.test(pathname);
  if (hostMatches(hostname, "facebook.com")) return pathname.includes("/videos/") || /^\/(?:watch|reel|share)\/?/.test(pathname);
  if (hostMatches(hostname, "fb.watch")) return pathname.length > 1;
  if (hostMatches(hostname, "x.com") || hostMatches(hostname, "twitter.com")) return /\/[^/]+\/status\/\d+/.test(pathname);
  if (hostMatches(hostname, "vimeo.com")) return /^\/(?:video\/)?\d+/.test(pathname);
  return true;
}

function allowedHosts() {
  const configured = process.env.VIDEO_DOWNLOAD_ALLOWED_HOSTS
    ?.split(",")
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean) ?? [];
  return [...defaultAllowedHosts, ...configured];
}

function isAllowedVideoUrl(url: URL) {
  const hostname = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (isIP(hostname)) return false;
  return allowedHosts().some((domain) => hostMatches(hostname, domain)) && supportedPath(url);
}

export function parseDownloadInput(value: unknown): CreateDownloadInput {
  if (!value || typeof value !== "object") throw new Error("Invalid download request.");
  const candidate = value as Partial<CreateDownloadInput>;
  if (typeof candidate.url !== "string") throw new Error("A video URL is required.");

  let url: URL;
  try {
    url = new URL(candidate.url.trim());
  } catch {
    throw new Error("Enter a valid video URL.");
  }
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || !isAllowedVideoUrl(url)) {
    throw new Error("This video host or URL format is not supported.");
  }
  if (candidate.format !== "MP4" && candidate.format !== "MP3") throw new Error("Unsupported output format.");
  const qualities = ["Best quality", "1080p", "720p", "480p"];
  if (!candidate.quality || !qualities.includes(candidate.quality)) throw new Error("Unsupported video quality.");

  return { url: url.toString(), format: candidate.format, quality: candidate.quality };
}

function publicJob(job: DownloadJob): DownloadJobView {
  return {
    id: job.id,
    url: job.url,
    format: job.format,
    quality: job.quality,
    title: job.title,
    host: job.host,
    progress: job.progress,
    status: job.status,
    speed: job.speed,
    eta: job.eta,
    error: job.error,
    filename: job.filename,
    createdAt: job.createdAt,
    downloadUrl: job.status === "complete" ? `/api/download-video/${job.id}/file` : null,
  };
}

function parseOutputLine(job: DownloadJob, rawLine: string) {
  const line = rawLine.trim();
  if (!line) return;
  if (line.startsWith("download:")) {
    const [percent, speed, eta] = line.slice("download:".length).split("|");
    const numeric = Number.parseFloat(percent.replace("%", "").trim());
    if (Number.isFinite(numeric)) job.progress = Math.max(job.progress, Math.min(99, numeric));
    job.speed = speed && speed !== "NA" ? speed.trim() : null;
    job.eta = eta && eta !== "NA" ? eta.trim() : null;
  } else if (line.startsWith("__CRAFTAPP_FILE__:")) {
    job.filePath = line.slice("__CRAFTAPP_FILE__:".length).trim();
  } else {
    job.logs.push(line);
    job.logs = job.logs.slice(-12);
  }
}

function applyOutput(job: DownloadJob, stream: "stdout" | "stderr", text: string, flush = false) {
  const bufferKey = stream === "stdout" ? "stdoutBuffer" : "stderrBuffer";
  const combined = job[bufferKey] + text;
  const lines = combined.split(/\r?\n/);
  job[bufferKey] = flush ? "" : (lines.pop() ?? "");
  if (flush && lines.at(-1) === "") lines.pop();
  for (const line of lines) parseOutputLine(job, line);
  if (flush && job[bufferKey]) {
    parseOutputLine(job, job[bufferKey]);
    job[bufferKey] = "";
  }
}

function isCancelled(job: DownloadJob) {
  return job.status === "cancelled";
}

function terminateProcess(job: DownloadJob) {
  const child = job.process;
  if (!child?.pid) return;
  if (process.platform === "win32") {
    spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore", windowsHide: true });
    return;
  }
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    child.kill("SIGTERM");
  }
}

async function runDownload(job: DownloadJob) {
  try {
    const [binaryPath, mediaTools] = await Promise.all([getYtDlpPath(), getMediaToolPaths()]);
    if (isCancelled(job)) return;
    await mkdir(job.outputDirectory, { recursive: true });
    const outputTemplate = path.join(job.outputDirectory, "video.%(ext)s");
    const args = buildDownloadArguments(job, outputTemplate);
    const child = spawn(binaryPath, args, {
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
      detached: process.platform !== "win32",
      env: {
        ...process.env,
        PATH: [path.dirname(mediaTools.ffmpegPath), path.dirname(mediaTools.ffprobePath), process.env.PATH]
          .filter(Boolean)
          .join(path.delimiter),
      },
    });
    job.process = child;
    job.status = "downloading";

    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk: string) => applyOutput(job, "stdout", chunk));
    child.stderr.on("data", (chunk: string) => applyOutput(job, "stderr", chunk));

    let timedOut = false;
    const timeout = setTimeout(() => {
      timedOut = true;
      terminateProcess(job);
    }, maxRuntimeMs);
    timeout.unref?.();

    await new Promise<void>((resolve, reject) => {
      child.once("error", reject);
      child.once("close", (code, signal) => {
        clearTimeout(timeout);
        applyOutput(job, "stdout", "", true);
        applyOutput(job, "stderr", "", true);
        if (isCancelled(job)) return resolve();
        if (timedOut) return reject(new Error("The download exceeded the allowed processing time."));
        if (signal) return reject(new Error(`The downloader stopped unexpectedly (${signal}).`));
        if (code === 0) return resolve();
        reject(new Error(job.logs.at(-1) ?? `yt-dlp exited with code ${code}.`));
      });
    });

    if (isCancelled(job)) return;
    if (!job.filePath) {
      const files = await readdir(job.outputDirectory);
      const output = files.find((file) => file.startsWith("video."));
      if (output) job.filePath = path.join(job.outputDirectory, output);
    }
    if (!job.filePath) throw new Error("The downloader finished without producing a file.");
    await stat(job.filePath);
    job.filename = path.basename(job.filePath);
    job.progress = 100;
    job.speed = null;
    job.eta = null;
    job.status = "complete";
  } catch (error) {
    if (job.status !== "cancelled") {
      job.status = "failed";
      job.error = error instanceof Error ? error.message : "The download failed unexpectedly.";
    }
  } finally {
    job.process = null;
    job.finishedAt = Date.now();
  }
}

function scheduleDownloads() {
  while (runtime.active < maxConcurrentDownloads && runtime.pending.length > 0) {
    const id = runtime.pending.shift();
    const job = id ? runtime.jobs.get(id) : null;
    if (!job || job.status !== "queued") continue;
    runtime.active += 1;
    void runDownload(job).finally(() => {
      runtime.active = Math.max(0, runtime.active - 1);
      scheduleDownloads();
    });
  }
}

async function cleanupExpiredJobs() {
  const now = Date.now();
  const removals: Promise<void>[] = [];
  for (const [id, job] of runtime.jobs) {
    if (!job.finishedAt) continue;
    const ttl = job.status === "complete" ? completedTtlMs : failedTtlMs;
    if (now - job.finishedAt < ttl) continue;
    runtime.jobs.delete(id);
    removals.push(rm(job.outputDirectory, { recursive: true, force: true }));
  }
  await Promise.allSettled(removals);
}

if (!runtime.cleanupTimer) {
  runtime.cleanupTimer = setInterval(() => void cleanupExpiredJobs(), 60_000);
  runtime.cleanupTimer.unref?.();
}

export function createDownload(input: CreateDownloadInput) {
  if (runtime.jobs.size >= maxStoredJobs) throw new DownloadCapacityError();
  const id = randomUUID();
  const url = new URL(input.url);
  const job: DownloadJob = {
    ...input,
    id,
    title: `${url.hostname.replace(/^www\./, "")} video`,
    host: url.hostname.replace(/^www\./, ""),
    progress: 0,
    status: "queued",
    speed: null,
    eta: null,
    error: null,
    filename: null,
    filePath: null,
    outputDirectory: path.join(tmpdir(), "craftapp-video-downloader", "downloads", id),
    createdAt: new Date().toISOString(),
    finishedAt: null,
    process: null,
    logs: [],
    stdoutBuffer: "",
    stderrBuffer: "",
  };
  runtime.jobs.set(id, job);
  runtime.pending.push(id);
  scheduleDownloads();
  return publicJob(job);
}

export function getDownload(id: string) {
  const job = runtime.jobs.get(id);
  return job ? publicJob(job) : null;
}

export function getDownloadFile(id: string) {
  const job = runtime.jobs.get(id);
  if (!job || job.status !== "complete" || !job.filePath || !job.filename) return null;
  return { path: job.filePath, filename: job.filename };
}

export function cancelDownload(id: string) {
  const job = runtime.jobs.get(id);
  if (!job) return null;
  if (job.status === "queued" || job.status === "downloading") {
    job.status = "cancelled";
    job.speed = null;
    job.eta = null;
    job.finishedAt = Date.now();
    runtime.pending = runtime.pending.filter((pendingId) => pendingId !== id);
    terminateProcess(job);
  }
  return publicJob(job);
}

export function getDownloadRuntimeStats() {
  return {
    active: runtime.active,
    pending: runtime.pending.length,
    jobs: runtime.jobs.size,
    maxConcurrent: maxConcurrentDownloads,
  };
}
