#!/usr/bin/env node
/**
 * Smoke test for a running BrandOS deployment.
 *
 *   npm run smoke                         # http://localhost:3000
 *   npm run smoke -- http://localhost:3100
 *   SMOKE_BASE_URL=https://theBrandOS.tech npm run smoke
 *
 * Non-mutating: it never submits a valid signup and never downloads a full release
 * binary. Exit code 0 means every required check passed.
 */
import process from "node:process";

const baseArg = process.argv[2] || process.env.SMOKE_BASE_URL || "http://127.0.0.1:3000";
let baseUrl;
try {
  baseUrl = new URL(baseArg);
} catch {
  console.error(`Invalid base URL: ${baseArg}`);
  process.exit(2);
}
baseUrl.pathname = baseUrl.pathname.replace(/\/+$/, "");
const base = baseUrl.toString().replace(/\/$/, "");

let passed = 0;
let failed = 0;
const failures = [];

function record(ok, name, detail, mode = "required") {
  if (ok) {
    passed += 1;
    console.log(`  PASS  ${name}${detail ? ` — ${detail}` : ""}`);
  } else if (mode === "warn") {
    console.log(`  WARN  ${name}${detail ? ` — ${detail}` : ""}`);
  } else {
    failed += 1;
    failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
    console.log(`  FAIL  ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

async function request(pathname, init = {}) {
  const url = `${base}${pathname}`;
  try {
    return await fetch(url, { redirect: "manual", ...init });
  } catch (error) {
    return { networkError: error instanceof Error ? error.message : String(error) };
  }
}

function section(title) {
  console.log(`\n${title}`);
}

async function checkPage(pathname, expectText) {
  const res = await request(pathname);
  if (res.networkError) {
    record(false, `GET ${pathname}`, res.networkError);
    return;
  }
  const status = res.status;
  const isRedirect = status >= 300 && status < 400;
  if (isRedirect) {
    record(false, `GET ${pathname}`, `redirects (${status} → ${res.headers.get("location") ?? "?"})`);
    return;
  }
  const type = res.headers.get("content-type") ?? "";
  const body = await res.text();
  const okStatus = status === 200;
  const okType = type.includes("text/html");
  const hasExpected = expectText ? body.includes(expectText) : true;
  const noErrorOverlay = !body.includes("__next_error__");
  record(
    okStatus && okType && hasExpected && noErrorOverlay,
    `GET ${pathname}`,
    `HTTP ${status}${okType ? "" : `, content-type ${type || "missing"}`}${hasExpected ? "" : `, missing "${expectText}"`}`,
  );
}

async function checkAsset(pathname, expectedType) {
  const res = await request(pathname);
  if (res.networkError) {
    record(false, `GET ${pathname}`, res.networkError);
    return;
  }
  const type = res.headers.get("content-type") ?? "";
  const ok = res.status === 200 && type.includes(expectedType);
  record(ok, `GET ${pathname}`, `HTTP ${res.status} · ${type || "no content-type"}`);
  await res.body?.cancel().catch(() => {});
}

async function main() {
  console.log(`BrandOS smoke test → ${base}\n`);

  section("Pages (no redirects allowed)");
  await checkPage("/", "BrandOS");
  await checkPage("/download", "Download");
  await checkPage("/demo", "Handover");
  await checkPage("/architecture", "architecture");
  await checkPage("/changelog", "Changelog");
  await checkPage("/privacy", "Privacy");
  await checkPage("/terms", "Terms");
  await checkPage("/security", "Security");

  section("Posters & static endpoints");
  await checkAsset("/media/poster-intro.svg", "image/svg");
  await checkAsset("/media/poster-demo.svg", "image/svg");
  const robots = await request("/robots.txt");
  if (robots.networkError) record(false, "GET /robots.txt", robots.networkError);
  else {
    const text = await robots.text();
    record(
      robots.status === 200 && text.includes("Sitemap:") && text.includes("Disallow: /api/"),
      "GET /robots.txt",
      `HTTP ${robots.status}`,
    );
  }

  const sitemap = await request("/sitemap.xml");
  if (sitemap.networkError) record(false, "GET /sitemap.xml", sitemap.networkError);
  else {
    const text = await sitemap.text();
    const hasRoutes = ["/download", "/demo", "/architecture", "/changelog", "/privacy", "/terms", "/security"].every(
      (route) => text.includes(route),
    );
    record(sitemap.status === 200 && hasRoutes, "GET /sitemap.xml", `HTTP ${sitemap.status}${hasRoutes ? "" : ", missing routes"}`);
  }

  const manifest = await request("/manifest.webmanifest");
  if (manifest.networkError) record(false, "GET /manifest.webmanifest", manifest.networkError);
  else {
    record(manifest.status === 200, "GET /manifest.webmanifest", `HTTP ${manifest.status}`);
      await manifest.body?.cancel().catch(() => {});
  }

  const secTxt = await request("/.well-known/security.txt");
  if (secTxt.networkError) record(false, "GET /.well-known/security.txt", secTxt.networkError);
  else {
    const text = await secTxt.text();
    record(secTxt.status === 200 && text.includes("Contact:"), "GET /.well-known/security.txt", `HTTP ${secTxt.status}`);
  }

  await checkAsset("/og-image.png", "image/png");
  await checkAsset("/icon.svg", "image/svg");

  section("Security headers on /");
  const home = await request("/");
  await home.body?.cancel().catch(() => {});
  if (home.networkError) {
    record(false, "GET / headers", home.networkError);
  } else {
    const csp = home.headers.get("content-security-policy") ?? "";
    record(csp.includes("nonce-") && csp.includes("strict-dynamic"), "CSP with nonce + strict-dynamic", csp ? "present" : "missing");
    record(csp.includes("object-src 'none'") && csp.includes("frame-ancestors 'none'"), "CSP object-src/frame-ancestors locked");
    record(home.headers.get("x-content-type-options") === "nosniff", "X-Content-Type-Options: nosniff");
    record(home.headers.get("x-frame-options") === "DENY", "X-Frame-Options: DENY");
    record(Boolean(home.headers.get("referrer-policy")), "Referrer-Policy", home.headers.get("referrer-policy") ?? "missing");
    record(Boolean(home.headers.get("permissions-policy")), "Permissions-Policy", home.headers.get("permissions-policy") ?? "missing");
    record(Boolean(home.headers.get("cross-origin-opener-policy")), "Cross-Origin-Opener-Policy", home.headers.get("cross-origin-opener-policy") ?? "missing");
    record(!home.headers.get("x-powered-by"), "X-Powered-By removed");
    if (base.startsWith("https://")) {
      record(
        (home.headers.get("strict-transport-security") ?? "").includes("max-age="),
        "Strict-Transport-Security",
        home.headers.get("strict-transport-security") ?? "missing",
      );
    } else {
      record(true, "Strict-Transport-Security", "skipped on http (set at the HTTPS proxy / production server)", "warn");
    }
  }

  section("API — health & release");
  const health = await request("/api/health");
  if (health.networkError) record(false, "GET /api/health", health.networkError);
  else {
    const data = await health.json().catch(() => null);
    record(
      health.status === 200 &&
        data?.status === "ok" &&
        data?.checks?.database === "ok" &&
        data?.checks?.releaseManifest === "ok",
      "GET /api/health",
      `HTTP ${health.status}${data?.status && data.status !== "ok" ? ` · ${JSON.stringify(data.checks ?? data.error)}` : ""}`,
    );
  }

  const releaseRes = await request("/api/releases/latest");
  if (releaseRes.networkError) record(false, "GET /api/releases/latest", releaseRes.networkError);
  else {
    const data = await releaseRes.json().catch(() => null);
    const ok =
      releaseRes.status === 200 &&
      typeof data?.version === "string" &&
      Array.isArray(data?.artifacts) &&
      data.artifacts.length >= 3;
    record(ok, "GET /api/releases/latest", `HTTP ${releaseRes.status} · v${data?.version ?? "?"} · ${data?.artifacts?.length ?? 0} artifacts`);
    if (ok) {
      const available = data.artifacts.filter((a) => a.available);
      console.log(
        `        release: ${data.available ? `LIVE — ${available.map((a) => a.id).join(", ")} available` : "PENDING — no binary registered yet (honest pending state)"}`,
      );
      for (const artifact of available) {
        if (artifact.sha256) {
          console.log(`        ${artifact.id}: ${artifact.sizeBytes} bytes · sha256 ${artifact.sha256.slice(0, 16)}…`);
        }
      }
    }
  }

  section("API — demo graph & ETag");
  const graphRes = await request("/api/demo/graph");
  let etag = null;
  if (graphRes.networkError) record(false, "GET /api/demo/graph", graphRes.networkError);
  else {
    etag = graphRes.headers.get("etag");
    const data = await graphRes.json().catch(() => null);
    const ok =
      graphRes.status === 200 &&
      data?.validation?.valid === true &&
      data?.counts?.nodes === data?.nodes?.length &&
      data?.counts?.edges === data?.edges?.length &&
      data?.nodes?.length === 9 &&
      data?.edges?.length === 16 &&
      data?.validation?.passed === data?.validation?.total;
    record(
      ok,
      "GET /api/demo/graph",
      `HTTP ${graphRes.status} · ${data?.nodes?.length ?? "?"} nodes · ${data?.edges?.length ?? "?"} edges · ${data?.validation?.passed ?? "?"}/${data?.validation?.total ?? "?"} checks`,
    );
    record(Boolean(etag), "Graph ETag header", etag ?? "missing");
  }
  if (etag) {
    const cached = await request("/api/demo/graph", { headers: { "If-None-Match": etag } });
    if (cached.networkError) record(false, "GET /api/demo/graph (If-None-Match)", cached.networkError);
    else {
      record(cached.status === 304, "GET /api/demo/graph (If-None-Match → 304)", `HTTP ${cached.status}`);
      await cached.body?.cancel().catch(() => {});
    }
  }

  section("API — demo assets");
  const slugs = ["symbol", "wordmark", "app-icon", "folder", "tokens", "manifest"];
  for (const slug of slugs) {
    const res = await request(`/api/demo/assets/${slug}`);
    if (res.networkError) {
      record(false, `GET /api/demo/assets/${slug}`, res.networkError);
      continue;
    }
    const disposition = res.headers.get("content-disposition") ?? "";
    const csp = res.headers.get("content-security-policy") ?? "";
    record(
      res.status === 200 && disposition.startsWith("attachment") && csp.includes("sandbox"),
      `GET /api/demo/assets/${slug}`,
      `HTTP ${res.status} · ${res.headers.get("content-type") ?? "?"}${disposition.startsWith("attachment") ? " · attachment" : " · NOT attachment"}`,
    );
    await res.body?.cancel().catch(() => {});
  }
  const badAsset = await request("/api/demo/assets/not-a-real-asset");
  if (badAsset.networkError) record(false, "GET /api/demo/assets/<unknown>", badAsset.networkError);
  else {
    record(badAsset.status === 404, "GET /api/demo/assets/<unknown> → 404", `HTTP ${badAsset.status}`);
    await badAsset.body?.cancel().catch(() => {});
  }

  section("API — downloads are allowlisted");
  const badDownload = await request("/api/download/not-a-real-artifact");
  if (badDownload.networkError) record(false, "GET /api/download/<unknown>", badDownload.networkError);
  else {
    record(badDownload.status === 404, "GET /api/download/<unknown> → 404", `HTTP ${badDownload.status}`);
    await badDownload.body?.cancel().catch(() => {});
  }
  const traversal = await request("/api/download/..%2Fmanifest.json");
  if (traversal.networkError) record(false, "GET /api/download/..%2Fmanifest.json", traversal.networkError);
  else {
    record(traversal.status === 404 || traversal.status === 400, "GET /api/download path traversal blocked", `HTTP ${traversal.status}`);
    await traversal.body?.cancel().catch(() => {});
  }
  const traversal2 = await request("/api/download/%2e%2e%2f%2e%2e%2fpackage.json");
  if (traversal2.networkError) record(false, "GET /api/download double traversal", traversal2.networkError);
  else {
    record(traversal2.status === 404 || traversal2.status === 400, "GET /api/download double traversal blocked", `HTTP ${traversal2.status}`);
    await traversal2.body?.cancel().catch(() => {});
  }

  const latest = await request("/api/releases/latest");
  if (!latest.networkError) {
    const data = await latest.json().catch(() => null);
    const installer = data?.artifacts?.find((a) => a.id === "windows-installer");
    if (installer?.available) {
      const controller = new AbortController();
      const res = await request("/api/download/windows-installer", { signal: controller.signal });
      if (res.networkError) {
        record(false, "GET /api/download/windows-installer", res.networkError);
      } else {
        const disposition = res.headers.get("content-disposition") ?? "";
        record(
          res.status === 200 && disposition.startsWith("attachment"),
          "GET /api/download/windows-installer",
          `HTTP ${res.status} · ${res.headers.get("content-length") ?? "?"} bytes · attachment`,
        );
        await res.body?.cancel().catch(() => {});
      }
      controller.abort();
    } else {
      console.log("  SKIP  GET /api/download/windows-installer — artifact not published on this deployment yet (expected pending state)");
    }
  }

  section("API — subscribe rejects hostile requests (non-mutating)");
  const evil = await request("/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://evil.example" },
    body: JSON.stringify({ email: "smoke@example.com", role: "founder", consent: true }),
  });
  if (evil.networkError) record(false, "POST /api/subscribe (cross-origin)", evil.networkError);
  else {
    record(evil.status === 403, "POST /api/subscribe cross-origin → 403", `HTTP ${evil.status}`);
    await evil.body?.cancel().catch(() => {});
  }

  const noOrigin = await request("/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "smoke@example.com", role: "founder", consent: true }),
  });
  if (noOrigin.networkError) record(false, "POST /api/subscribe (no origin)", noOrigin.networkError);
  else {
    record(noOrigin.status === 403, "POST /api/subscribe missing Origin → 403", `HTTP ${noOrigin.status}`);
    await noOrigin.body?.cancel().catch(() => {});
  }

  const wrongMethod = await request("/api/subscribe");
  if (wrongMethod.networkError) record(false, "GET /api/subscribe", wrongMethod.networkError);
  else {
    record(wrongMethod.status === 405, "GET /api/subscribe → 405", `HTTP ${wrongMethod.status}`);
    await wrongMethod.body?.cancel().catch(() => {});
  }

  section("Result");
  console.log(`  ${passed} passed, ${failed} failed`);
  if (failed > 0) {
    console.log("\nFailures:");
    for (const item of failures) console.log(`  - ${item}`);
    process.exit(1);
  }
  console.log("\nAll required smoke checks passed.");
}

main().catch((error) => {
  console.error("Smoke test crashed:", error);
  process.exit(1);
});
