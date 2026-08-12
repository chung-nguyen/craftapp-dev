import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { Readable } from "node:stream";
import { getDownloadFile } from "@/lib/video-downloader/download-service";

export const runtime = "nodejs";

const contentTypes: Record<string, string> = {
  mp4: "video/mp4",
  webm: "video/webm",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  mkv: "video/x-matroska",
};

function safeFilename(filename: string) {
  return filename.replace(/[^a-zA-Z0-9._-]/g, "_");
}

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  const { id } = await context.params;
  const file = getDownloadFile(id);
  if (!file) return Response.json({ error: "The download file is not ready." }, { status: 404 });

  try {
    const fileStat = await stat(file.path);
    const extension = file.filename.split(".").at(-1)?.toLowerCase() ?? "mp4";
    const stream = Readable.toWeb(createReadStream(file.path)) as ReadableStream;
    return new Response(stream, {
      headers: {
        "Content-Type": contentTypes[extension] ?? "application/octet-stream",
        "Content-Length": String(fileStat.size),
        "Content-Disposition": `attachment; filename="${safeFilename(file.filename)}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return Response.json({ error: "The download file is no longer available." }, { status: 410 });
  }
}
