import { getDemoAsset } from "@/lib/demo-assets";
import { apiError } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const asset = getDemoAsset(slug);

  if (!asset) {
    return apiError(404, "asset_not_found", "That demo asset does not exist.");
  }

  const body = asset.build({ servedAt: new Date().toISOString() });
  const asciiName = asset.filename.replace(/[^\x20-\x7E]/g, "_").replace(/"/g, "'");

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": asset.contentType,
      "Content-Disposition": `attachment; filename="${asciiName}"`,
      "Cache-Control": "no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "X-BrandOS-Asset": asset.slug,
    },
  });
}
