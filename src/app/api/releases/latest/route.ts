import { getReleasePayload } from "@/lib/release";
import { jsonNoStore } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const payload = await getReleasePayload();
  return jsonNoStore(payload);
}
