import { checkDatabase } from "@/lib/db";
import { getReleaseMeta } from "@/lib/release";
import { jsonNoStore } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  let databaseOk = false;
  try {
    databaseOk = checkDatabase();
  } catch {
    databaseOk = false;
  }

  const release = getReleaseMeta();
  const healthy = databaseOk && release.manifestValid;

  return jsonNoStore(
    {
      status: healthy ? "ok" : "degraded",
      service: "brandos-web",
      release: {
        version: release.version,
        channel: release.channel,
        manifestValid: release.manifestValid,
        downloadAvailable: release.available,
      },
      checks: {
        database: databaseOk ? "ok" : "error",
        releaseManifest: release.manifestValid ? "ok" : "error",
      },
      timestamp: new Date().toISOString(),
    },
    { status: healthy ? 200 : 503 },
  );
}
