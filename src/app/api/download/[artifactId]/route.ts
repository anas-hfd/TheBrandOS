import { createReadStream } from "node:fs";
import { Readable } from "node:stream";

import { recordDownload } from "@/lib/db";
import { getReleaseMeta, resolveDownload } from "@/lib/release";
import { apiError } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ artifactId: string }> },
) {
  const { artifactId } = await context.params;
  const resolved = await resolveDownload(artifactId);

  if (!resolved) {
    return apiError(
      404,
      "artifact_not_available",
      "That release artifact is not published on this deployment yet.",
    );
  }

  try {
    recordDownload(resolved.artifact.id, getReleaseMeta().version);
  } catch {
    // Anonymous download counting is best-effort and must never block delivery.
  }

  const nodeStream = createReadStream(resolved.filePath);
  const webStream = Readable.toWeb(nodeStream) as unknown as ReadableStream<Uint8Array>;
  const asciiName = resolved.filename.replace(/[^\x20-\x7E]/g, "_").replace(/"/g, "'");

  return new Response(webStream, {
    status: 200,
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Length": String(resolved.sizeBytes),
      "Content-Disposition": `attachment; filename="${asciiName}"; filename*=UTF-8''${encodeURIComponent(resolved.filename)}`,
      "Cache-Control": "no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  });
}
