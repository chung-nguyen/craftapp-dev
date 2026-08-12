export type DownloadFormat = "MP4" | "MP3";
export type DownloadQuality = "Best quality" | "1080p" | "720p" | "480p";
export type DownloadStatus = "queued" | "downloading" | "complete" | "cancelled" | "failed";

export type CreateDownloadInput = {
  url: string;
  format: DownloadFormat;
  quality: DownloadQuality;
};

export type DownloadJobView = CreateDownloadInput & {
  id: string;
  title: string;
  host: string;
  progress: number;
  status: DownloadStatus;
  speed: string | null;
  eta: string | null;
  error: string | null;
  filename: string | null;
  createdAt: string;
  downloadUrl: string | null;
};
