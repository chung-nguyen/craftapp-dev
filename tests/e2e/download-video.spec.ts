import { expect, test, type Page, type Route } from "@playwright/test";

type MockStatus = "queued" | "downloading" | "complete" | "cancelled" | "failed";

function job(id: string, status: MockStatus, overrides: Record<string, unknown> = {}) {
  return {
    id,
    url: "https://www.youtube.com/watch?v=test-video",
    format: "MP4",
    quality: "1080p",
    title: "YouTube video",
    host: "youtube.com",
    progress: status === "complete" ? 100 : status === "downloading" ? 42 : 0,
    status,
    speed: status === "downloading" ? "2.4MiB/s" : null,
    eta: status === "downloading" ? "00:08" : null,
    error: status === "failed" ? "Test extractor error" : null,
    filename: status === "complete" ? "video.mp4" : null,
    createdAt: "2026-08-11T12:00:00.000Z",
    downloadUrl: status === "complete" ? `/api/download-video/${id}/file` : null,
    ...overrides,
  };
}

async function mockDownloadApi(page: Page, options: { stayDownloading?: boolean } = {}) {
  let postCount = 0;
  let statusCount = 0;
  let deleteCount = 0;

  await page.route("**/api/download-video**", async (route: Route) => {
    const request = route.request();
    const url = new URL(request.url());
    const isRoot = url.pathname === "/api/download-video";

    if (isRoot && request.method() === "POST") {
      postCount += 1;
      const body = request.postDataJSON() as { url: string; format: string; quality: string };
      await route.fulfill({
        status: 202,
        contentType: "application/json",
        body: JSON.stringify(job(`job-${postCount}`, "queued", body)),
      });
      return;
    }

    if (request.method() === "DELETE") {
      deleteCount += 1;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(job("job-1", "cancelled")),
      });
      return;
    }

    if (request.method() === "GET" && /\/api\/download-video\/job-\d+$/.test(url.pathname)) {
      statusCount += 1;
      const id = url.pathname.split("/").at(-1) ?? "job-1";
      const status = options.stayDownloading || statusCount === 1 ? "downloading" : "complete";
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(job(id, status)),
      });
      return;
    }

    await route.fallback();
  });

  return {
    postCount: () => postCount,
    deleteCount: () => deleteCount,
  };
}

test.beforeEach(async ({ page }) => {
  await page.goto("/download-video");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("renders the downloader and validates empty and malformed links", async ({ page }) => {
  await expect(page).toHaveTitle(/Video Downloader/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Download any video");

  await page.getByRole("button", { name: "Download", exact: true }).click();
  await expect(page.getByText("Paste a video link to get started.", { exact: true })).toBeVisible();

  await page.getByLabel("Video URL").fill("not-a-url");
  await page.getByRole("button", { name: "Download", exact: true }).click();
  await expect(page.getByText(/complete link beginning with http:\/\/ or https:\/\//)).toBeVisible();
});

test("runs a mocked download through progress to a ready file", async ({ page }) => {
  await mockDownloadApi(page);
  await page.getByLabel("Video URL").fill("https://www.youtube.com/watch?v=test-video");
  await page.getByRole("button", { name: "Download", exact: true }).click();

  await expect(page.getByRole("heading", { name: "Your queue" })).toBeVisible();
  await expect(page.getByText(/42% · 2.4MiB\/s · 00:08 left/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Save file" })).toHaveAttribute(
    "href",
    "/api/download-video/job-1/file",
    { timeout: 5_000 },
  );
});

test("supports audio selection, cancellation, and retry", async ({ page }) => {
  const calls = await mockDownloadApi(page, { stayDownloading: true });
  await page.getByRole("button", { name: /Audio/ }).click();
  await expect(page.getByRole("combobox")).toBeDisabled();
  await page.getByLabel("Video URL").fill("https://www.youtube.com/watch?v=test-video");
  await page.getByRole("button", { name: "Download", exact: true }).click();

  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByText("Cancelled")).toBeVisible();
  expect(calls.deleteCount()).toBe(1);

  await page.getByRole("button", { name: "Retry" }).click();
  await expect.poll(calls.postCount).toBe(2);
});

test("exposes the mobile navigation at a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await expect(navigation).not.toBeVisible();
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await expect(navigation).toBeVisible();
  await expect(navigation.getByRole("link", { name: "How it works" })).toBeVisible();
});

test("recovers safely from malformed browser history", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("craftapp-video-downloads", JSON.stringify({ malformed: true })));
  await page.reload();

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Download any video");
  await page.getByRole("button", { name: "Downloads" }).click();
  await expect(page.getByText("No downloads yet")).toBeVisible();
});

test("loads application assets without external CDN requests", async ({ page }) => {
  const externalRequests: string[] = [];
  page.on("request", (request) => {
    const requestedUrl = new URL(request.url());
    if (requestedUrl.hostname !== "127.0.0.1") externalRequests.push(request.url());
  });

  await page.goto("/");
  await page.goto("/generate-video-ai-tools");
  await page.goto("/download-video");
  await page.waitForLoadState("networkidle");

  expect(externalRequests).toEqual([]);
});

test("API rejects malformed and private-network URLs", async ({ request }) => {
  const invalid = await request.post("/api/download-video", {
    data: { url: "not-a-url", format: "MP4", quality: "1080p" },
  });
  expect(invalid.status()).toBe(400);

  const privateTarget = await request.post("/api/download-video", {
    data: { url: "http://127.0.0.1/private", format: "MP4", quality: "1080p" },
  });
  expect(privateTarget.status()).toBe(400);
  await expect(privateTarget.json()).resolves.toEqual({ error: "This video host or URL format is not supported." });

  const unsupportedHost = await request.post("/api/download-video", {
    data: { url: "https://example.com/video.mp4", format: "MP4", quality: "1080p" },
  });
  expect(unsupportedHost.status()).toBe(400);
});
