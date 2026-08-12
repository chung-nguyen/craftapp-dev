import { cancelDownload, getDownload } from "@/lib/video-downloader/download-service";

export const runtime = "nodejs";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  const { id } = await context.params;
  const job = getDownload(id);
  if (!job) return Response.json({ error: "Download not found." }, { status: 404 });
  return Response.json(job, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(_request: Request, context: Context) {
  const { id } = await context.params;
  const job = cancelDownload(id);
  if (!job) return Response.json({ error: "Download not found." }, { status: 404 });
  return Response.json(job);
}
