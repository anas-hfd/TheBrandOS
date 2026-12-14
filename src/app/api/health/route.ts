import { checkDatabase } from "@/lib/db";
import { getReleaseMeta } from "@/lib/release";
import { jsonNoStore } from "@/lib/security";

export const dynamic = "force-dynamic";

export async function GET() {
  const dbStatus = await checkDatabase();
  const release = await getReleaseMeta();
  const healthy = dbStatus !== "error" && release.manifestValid;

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
        database: dbStatus,
        releaseManifest: release.manifestValid ? "ok" : "error",
      },
      timestamp: new Date().toISOString(),
    },
    { status: healthy ? 200 : 503 },
  );
}
