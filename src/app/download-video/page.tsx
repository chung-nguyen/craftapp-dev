import type { Metadata } from "next";
import { DownloadVideoClient } from "./DownloadVideoClient";

export const metadata: Metadata = {
  title: "Video Downloader — Save videos in seconds | CraftApp",
  description:
    "Download videos from your favorite platforms in high quality. Fast, private, and simple to use.",
};

export default function DownloadVideoPage() {
  return <DownloadVideoClient />;
}
