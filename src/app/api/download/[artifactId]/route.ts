import { createReadStream } from "node:fs";
import { Readable } from "node:stream";

import { getOptionalCloudflareEnv } from "@/lib/cloudflare";
import { recordDownload } from "@/lib/db";
import { getReleaseMeta, resolveDownload } from "@/lib/release";
import { apiError } from "@/lib/security";

export const dynamic = "force-dynamic";

function downloadHeaders(filename: string, sizeBytes?: number | null): Record<string, string> {
  const asciiName = filename.replace(/[^\x20-\x7E]/g, "_").replace(/"/g, "'");
  const headers: Record<string, string> = {
    "Content-Type": "application/octet-stream",
    "Content-Disposition": `attachment; filename="${asciiName}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
    "Cache-Control": "no-store, max-age=0",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "default-src 'none'; sandbox",
    "Cross-Origin-Resource-Policy": "same-origin",
  };
  if (typeof sizeBytes === "number" && Number.isFinite(sizeBytes) && sizeBytes > 0) {
    headers["Content-Length"] = String(sizeBytes);
  }
  return headers;
}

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
    const releaseMeta = await getReleaseMeta();
    await recordDownload(resolved.artifact.id, releaseMeta.version);
  } catch {
    // Anonymous download counting is best-effort and must never block delivery.
  }

  if (resolved.source === "redirect") {
    return new Response(null, {
      status: 302,
      headers: {
        Location: resolved.externalUrl,
        "Cache-Control": "no-store, max-age=0",
      },
    });
  }

  if (resolved.source === "r2") {
    const cfEnv = await getOptionalCloudflareEnv();
    const object = await cfEnv?.RELEASES_BUCKET?.get(resolved.objectKey);
    if (!object || !object.body) {
      return apiError(
        404,
        "artifact_not_available",
        "That release artifact is not published on this deployment yet.",
      );
    }
    return new Response(object.body, {
      status: 200,
      headers: downloadHeaders(resolved.filename, resolved.sizeBytes),
    });
  }

  const nodeStream = createReadStream(resolved.filePath);
  const webStream = Readable.toWeb(nodeStream) as unknown as ReadableStream<Uint8Array>;

  return new Response(webStream, {
    status: 200,
    headers: downloadHeaders(resolved.filename, resolved.sizeBytes),
  });
}
