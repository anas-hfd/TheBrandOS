import { createHash } from "node:crypto";

import { getDemoGraphPayload } from "@/lib/demo-graph";
import { jsonNoStore } from "@/lib/security";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const payload = getDemoGraphPayload();
  const core = JSON.stringify(payload);
  const etag = `"${createHash("sha256").update(core).digest("hex").slice(0, 16)}"`;
  const ifNoneMatch = request.headers.get("if-none-match");

  if (ifNoneMatch === etag) {
    return new Response(null, {
      status: 304,
      headers: { ETag: etag, "Cache-Control": "no-store, max-age=0" },
    });
  }

  return jsonNoStore(
    { ...payload, servedAt: new Date().toISOString() },
    { headers: { ETag: etag } },
  );
}
