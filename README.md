This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Video downloader

The downloader is available at [http://localhost:3000/download-video](http://localhost:3000/download-video). It runs yt-dlp on the Next.js server, streams job progress to the browser, and stores completed files in the operating system's temporary directory.

On first use, the server downloads the standalone yt-dlp release for its platform, verifies it against the release SHA-256 checksum, and performs a health check. Set `YT_DLP_PATH` to use a managed binary instead. Platform-specific ffmpeg and ffprobe binaries are installed with the application and health-checked before use; `FFMPEG_PATH` and `FFPROBE_PATH` can override them.

Deploy this route to a persistent, single-instance Node.js runtime with outbound access to GitHub and supported media hosts, a writable temporary directory, and sufficient request duration for media downloads. It is not suitable for edge-only or multi-replica runtimes without replacing the in-memory queue with shared infrastructure. The bundled media tools are GPL-3.0-or-later; preserve their package licenses when distributing the application.

Resource controls can be tuned with `VIDEO_DOWNLOAD_CONCURRENCY`, `VIDEO_DOWNLOAD_MAX_JOBS`, `VIDEO_DOWNLOAD_TIMEOUT_MS`, `VIDEO_DOWNLOAD_FILE_TTL_MS`, `VIDEO_DOWNLOAD_MAX_FILESIZE`, and `VIDEO_DOWNLOAD_RATE_LIMIT`. `VIDEO_DOWNLOAD_ALLOWED_HOSTS` adds trusted custom hosts to the default platform allowlist.

Rate limiting is deliberately global unless `VIDEO_DOWNLOAD_TRUST_PROXY=true` is set. Enable that option only behind a proxy that overwrites `X-Forwarded-For`; otherwise clients could spoof the header to bypass per-IP limits.

### Tests

Install the browser once, then run both suites:

```bash
npx playwright install chromium
npm test
```

Use `npm run test:unit` for the Vitest command-builder and request-validation tests, or `npm run test:e2e` for the Playwright browser and API flows. Media API responses are mocked in browser tests, so CI never downloads third-party videos.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
