import type { CreateDownloadInput } from "./types";

const qualityHeight = {
  "1080p": 1080,
  "720p": 720,
  "480p": 480,
} as const;

export function buildDownloadArguments(
  input: CreateDownloadInput,
  outputTemplate: string,
) {
  const configuredMaxSize = process.env.VIDEO_DOWNLOAD_MAX_FILESIZE?.trim();
  const maxFileSize = configuredMaxSize && /^\d+(?:\.\d+)?[KMG]$/i.test(configuredMaxSize)
    ? configuredMaxSize.toUpperCase()
    : "500M";
  const args = [
    "--newline",
    "--no-warnings",
    "--no-playlist",
    "--max-filesize",
    maxFileSize,
    "--socket-timeout",
    "30",
    "--retries",
    "3",
    "--fragment-retries",
    "3",
    "--progress",
    "--progress-template",
    "download:%(progress._percent_str)s|%(progress._speed_str)s|%(progress._eta_str)s",
    "--print",
    "after_move:__CRAFTAPP_FILE__:%(filepath)s",
    "--restrict-filenames",
    "--output",
    outputTemplate,
  ];

  if (input.format === "MP3") {
    args.push("--extract-audio", "--audio-format", "mp3", "--audio-quality", "0");
  } else if (input.quality === "Best quality") {
    args.push(
      "--format",
      "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best",
      "--merge-output-format",
      "mp4",
    );
  } else {
    const height = qualityHeight[input.quality];
    args.push(
      "--format",
      `bestvideo[height<=${height}][ext=mp4]+bestaudio[ext=m4a]/best[height<=${height}][ext=mp4]/best[height<=${height}]/best[ext=mp4]/best`,
      "--merge-output-format",
      "mp4",
    );
  }

  args.push("--", input.url);
  return args;
}
