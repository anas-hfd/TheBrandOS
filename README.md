# BrandOS — theBrandOS.tech

The public product home for **BrandOS**, the local-first brand operating system built with **Rust + Tauri + React** by Fullstack Brand LLC. This repository is the full-stack website for [theBrandOS.tech](https://theBrandOS.tech), built for the **.tech No Excuses Fund**.

It is a descriptive product site with a real download link, not a web clone of the desktop app:

- a product home that explains the seven studios, the Brand Universe, the honest build status and the AI/voice roadmap;
- a **Download** page that serves the Windows Pre-Alpha Prototype setup installer, portable executable and sample `.brandos` project metadata with SHA-256 verification and GitHub Release delivery;
- **two video slots** (intro film + product demonstration) supporting Mux playback IDs (`MUX_INTRO_PLAYBACK_ID`, `MUX_PRODUCT_PLAYBACK_ID`) or local MP4s in `public/media/`;
- an **Architecture** deep dive, **Changelog**, Privacy, Terms and Security pages;
- a browser-native **Concept Demo** (`/demo`) that reproduces the exported HTML Client Delivery Portal for a fictional sample brand, Vela — so reviewers on any OS can inspect the output without installing Windows.

No fake screenshots, customers, metrics, testimonials, dates or checksums are used anywhere. AI and voice capabilities are labelled **Roadmap / Next Milestone**, never as shipped features.

---

## 1. Quick start

Requirements: **Node.js 24** (uses the built-in `node:sqlite` module) and npm.

```powershell
npm install
npm run dev            # http://localhost:3000
```

Production build (self-contained standalone server):

```powershell
npm run build          # builds + copies static assets into .next/standalone
npm run start          # http://localhost:3000  (npm run start -- --port 3100 to change port)
npm run smoke          # probes a running server at http://127.0.0.1:3000
```

Useful scripts:

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build + standalone preparation (`postbuild`) |
| `npm run start` | Runs the standalone production server |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript rules) |
| `npm run check` | typecheck + lint + build |
| `npm run release:add -- <artifact-id> <file>` | Registers a real release file in `releases/manifest.json` |
| `npm run smoke -- <base-url>` | Non-mutating smoke test of pages, APIs, headers and download allowlists |

---

## 2. Routes

| Route | What it is |
| --- | --- |
| `/` | Product home: interactive Brand Universe map, two film slots, problem/why, studio tabs, AI roadmap, architecture, live status table, founder & signup |
| `/download` | Real download page. Serves the Windows Pre-Alpha setup and portable executables once registered; pending artifacts stay clearly marked until published |
| `/demo` | Concept demo: interactive handover portal for the fictional Vela sample brand (assets, motion & sound, folder icons, dependency graph, handover package) |
| `/architecture` | Engineering deep dive: layers, `.brandos` container model, asset resolution, shared capabilities, interop loop, IDE blueprint, AI blueprint, security |
| `/changelog` | Milestone log ordered by build sequence (no invented dates) |
| `/privacy`, `/terms`, `/security` | Real policy, terms and security/disclosure pages |

Footer links: Download, Demo, Architecture, Changelog, Privacy, Terms, Security, Contact (`contact@fullstackbrand.co`).

APIs (all `no-store`):

| Endpoint | Purpose |
| --- | --- |
| `GET /api/health` | DB + manifest health (200 / 503) |
| `GET /api/releases/latest` | Public release metadata, live availability, computed hashes |
| `GET /api/download/[artifactId]` | Streams an allowlisted release artifact as an attachment; 404 until published |
| `POST /api/subscribe` | Build-update signup: same-origin check, Zod validation, honeypot, rate limit, SQLite upsert |
| `GET /api/demo/graph` | Validated demo dependency graph with ETag / 304 |
| `GET /api/demo/assets/[slug]` | Six generated sample assets (`symbol`, `wordmark`, `app-icon`, `folder`, `tokens`, `manifest`) as attachments |

---

## 3. Project structure

```
src/
  app/                 App Router pages + API route handlers
    page.tsx           Home
    download/          Download page
    demo/              Handover demo page
    architecture/      Engineering page
    changelog/         Milestones
    privacy/ terms/ security/
    api/               health, releases, download, subscribe, demo graph/assets
  components/
    site/              Header, footer, brand mark
    home/              HeroUniverse, StudioShowcase, StatusMatrix, ProblemSection, AiSection, ArchitectureSection, FounderSection
    demo/              Vela handover portal panels (overview, assets, motion, graph, icons, handover)
    ui/                VideoSlot, SubscribeForm, CopyButton, SectionHeading, LegalPage
  content/             Site config, studios, status matrix, changelog, Vela demo data
  lib/                 release, db (node:sqlite), security, validation (zod), demo-graph, demo-assets, media, utils
  styles/              tokens, base, layout, home, pages, demo
  proxy.ts             Per-request nonce CSP + security headers (Next 16 proxy)
public/
  media/               poster-intro.svg, poster-demo.svg, README.md (video drop zone)
  brandos-mark.svg, og-image.png, icon.svg, .well-known/security.txt
releases/
  manifest.json        Release metadata; availability is derived from files actually present
  README.md            How release files are registered
scripts/
  register-release.mjs Copies a real artifact, computes SHA-256, updates the manifest
  prepare-standalone.mjs postbuild static copy
  start-standalone.mjs Local standalone launcher
  smoke.mjs            Smoke test
  og-source.html       Source used to render public/og-image.png
data/                  Runtime SQLite database (gitignored, created on first write)
```

---

## 4. Publishing the Windows Pre-Alpha Prototype (`/download`)

`releases/manifest.json` defines the release artifacts:

| Artifact id | Filename | Notes |
| --- | --- | --- |
| `windows-installer` | `BrandOS_0.1.0-pre-alpha_x64-setup.exe` | Recommended setup installer |
| `windows-portable` | `BrandOS_0.1.0-pre-alpha_x64-portable.exe` | Portable executable |
| `sample-project` | `BrandOS_Sample.brandos` | Vela sample project |

Register or update an artifact with:

```powershell
npm run release:add -- windows-installer "C:\builds\BrandOS_0.1.0-pre-alpha_x64-setup.exe" --url "https://github.com/anas-hfd/TheBrandOS/releases/tag/v0.1.0-pre-alpha" --no-copy
npm run release:add -- windows-portable "C:\builds\BrandOS_0.1.0-pre-alpha_x64-portable.exe" --url "https://github.com/anas-hfd/TheBrandOS/releases/tag/v0.1.0-pre-alpha" --no-copy
npm run release:add -- sample-project "C:\builds\BrandOS_Sample.brandos"
```

The script validates the artifact id, copies the file into `releases/`, computes its **real byte size and SHA-256**, stamps `releasedAt` if empty and writes the manifest. The download page and `/api/download/<id>` pick it up immediately — no rebuild needed. Use `--signed true|false` to reflect code-signing status and `--version <x.y.z>` when bumping the version (it rewrites version strings in artifact filenames).

If the files are not present, `/download` deliberately shows an honest pending state (“Package being staged”) and `/api/download/<id>` returns 404. Nothing is faked.

---

## 5. Adding the two videos

The home page checks for the files at request time (`src/lib/media.ts`):

| Slot | File to add | Poster already present |
| --- | --- | --- |
| Film 01 — 60 s intro film | `public/media/intro-film.mp4` | `public/media/poster-intro.svg` |
| Film 02 — 90 s product demo | `public/media/product-demo.mp4` | `public/media/poster-demo.svg` |

Drop in web-optimized 1920×1080 MP4s (H.264 + AAC, `faststart`). The poster buttons switch from the honest pending dialog to a playing `<video>` automatically. Keep the demo chapter markers in `src/app/page.tsx` (`productChapters`) aligned with the final edit. More detail is in `public/media/README.md`.

After adding videos or release files to a running standalone build, remember that `public/` is copied into `.next/standalone/public` at build time — rebuild, or add the files to both locations (Docker builds copy them on the next `docker compose build`).

---

## 6. Environment variables

Copy `.env.example` to `.env.local` (or `.env` for Docker Compose):

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://thebrandos.tech` | Public canonical URL used in metadata and allowed origins |
| `SITE_URL` | (same) | Server-side public origin |
| `BRANDOS_DATA_DIR` | `./data` | Directory for `brandos.sqlite` (persistent volume in production) |
| `BRANDOS_RELEASES_DIR` | `./releases` | Directory containing `manifest.json` and release files |
| `APP_SECRET` | ephemeral if unset | HMAC key for rate-limit fingerprints. **Set a 32+ character secret in production** so limits survive restarts |
| `TRUST_PROXY` | `0` | Set to `1` only when a trusted reverse proxy sets `X-Forwarded-*` headers |

---

## 7. Security posture

- **Per-request nonce CSP** with `strict-dynamic` (built in `src/proxy.ts`), `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`; HSTS and `upgrade-insecure-requests` in production; no third-party scripts, fonts or trackers.
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, COOP/CORP, `poweredByHeader: false`.
- **Same-origin check** on the signup POST (Origin + Host, optional proxy headers only when `TRUST_PROXY=1`; `Sec-Fetch-Site: cross-site` rejected), JSON content-type required, 4 KB body cap.
- **Zod validation** with a strict schema, fixed role allowlist, explicit consent, hidden honeypot field.
- **Rate limiting** (5 signups / hour) stored in SQLite under an HMAC of the network identifier; raw IP addresses are never stored. `APP_SECRET` makes the hash non-reversible.
- **Allowlisted downloads**: artifact ids and demo asset slugs only; file paths are resolved inside fixed directories and never come from the request. Only manifest-listed artifacts are served, as attachments with a sandbox CSP.
- **Security headers on API responses** and `Cache-Control: no-store`.
- `/.well-known/security.txt` and a responsible-disclosure process on `/security`.

---

## 8. Deployment (Cloudflare Workers + GitHub)

The site builds for Cloudflare Workers via `@opennextjs/cloudflare` (`npm run cf:build`) and deploys automatically on push via GitHub integration (`npx wrangler deploy`), backed by Cloudflare D1 (`DB` binding in `wrangler.jsonc`). Local standalone Node execution (`npm run build && npm run start`) is also supported for local verification.

### DNS, TLS and the grant rules

- Point the `.tech` domain (both apex and `www`) at the server and issue TLS before submitting. The site sends HSTS in production.
- Submit the live root URL, e.g. `https://theBrandOS.tech` — a `.tech` domain serving the real product home. No parking page, no redirect to another domain, no login gate.
- Verify after go-live:

```bash
SMOKE_BASE_URL=https://theBrandOS.tech npm run smoke
```

The smoke test fails on redirects of the main routes, missing CSP, missing security headers, broken APIs or wrong graph validation. It never submits a valid signup or downloads a full binary.

### OG image

`public/og-image.png` (1200×630) is rendered from `scripts/og-source.html`. To regenerate after copy changes, open it in a browser at 1200×630 and capture a screenshot, or:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --screenshot="public\og-image.png" "file:///C:/AG/BrOS/scripts/og-source.html"
```

---

## 9. Remaining founder items

1. **Real sample project** (`BrandOS_Sample.brandos`) → register as `sample-project`.
2. **Product demo walkthrough video** → set `MUX_PRODUCT_PLAYBACK_ID` (or add `public/media/product-demo.mp4`) when ready.
3. **Real dates and commit URLs for the changelog** → fill `date` and `commitUrl` fields in `src/content/changelog.ts` from the development history; the page currently shows the build sequence and real tags only.
4. **Confirm code-signing status** once a Windows Authenticode certificate is applied (`--signed true`) and keep `releases/manifest.json` updated.

---

## 10. Grant compliance checklist (.tech No Excuses Fund)

- [x] Public product home on a `.tech` domain (`https://theBrandOS.tech`)
- [x] Full-stack build with real server routes and persistence (Cloudflare D1 / SQLite) — not a standalone landing page
- [x] Clear download path for the working Windows Pre-Alpha Prototype (`BrandOS_0.1.0-pre-alpha_x64-setup.exe` + `BrandOS_0.1.0-pre-alpha_x64-portable.exe`)
- [x] Interactive concept demo anyone can inspect without installing (`/demo`)
- [x] Honest status labelling: **Pre-Alpha Prototype · Active Development** vs **In Active Sprint** vs **Next Milestone / Roadmap**
- [x] AI / voice features clearly marked roadmap, with rights-and-consent note
- [x] Trust pages: Privacy, Terms, Security, responsible disclosure, `security.txt`
- [x] Security headers, CSP nonce, origin checks, validation, rate limiting, allowlisted downloads
- [ ] Real sample `.brandos` project registered (founder asset)
- [ ] Desktop walkthrough film added (`MUX_PRODUCT_PLAYBACK_ID` or `public/media/product-demo.mp4`)
- [ ] Real changelog dates / commit links filled in (founder data)

Legal entity: **Fullstack Brand LLC** · Contact: **contact@fullstackbrand.co** · Domain: **theBrandOS.tech**
