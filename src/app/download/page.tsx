import {
  Archive,
  ArrowDownToLine,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  Package,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CopyButton } from "@/components/ui/CopyButton";
import { getPublicRelease, type PublicArtifact } from "@/lib/release";
import { formatBytes, formatDate, formatVersionLabel } from "@/lib/utils";

import "@/styles/pages.css";

export const metadata: Metadata = {
  title: "Download the Windows Pre-Alpha Prototype",
  description:
    "Download BrandOS Desktop Pre-Alpha Prototype for Windows 10/11 — setup installer, portable executable, the Vela sample .brandos project and SHA-256 verification.",
  alternates: { canonical: "/download" },
  openGraph: {
    type: "website",
    title: "Download BrandOS Desktop Pre-Alpha Prototype (Windows)",
    description:
      "Windows 10/11 64-bit setup installer, portable executable, the Vela sample .brandos project and SHA-256 verification.",
    url: "/download",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Download BrandOS Pre-Alpha Prototype" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Download BrandOS Desktop Pre-Alpha Prototype (Windows)",
    description:
      "Windows 10/11 64-bit setup installer, portable executable, the Vela sample .brandos project and SHA-256 verification.",
    images: ["/og-image.png"],
  },
};

function artifactIcon(artifact: PublicArtifact) {
  if (artifact.kind === "installer") return <Package size={19} aria-hidden />;
  if (artifact.kind === "portable") return <Archive size={19} aria-hidden />;
  return <FileText size={19} aria-hidden />;
}

export default async function DownloadPage() {
  const release = await getPublicRelease();
  const recommended =
    release.artifacts.find((artifact) => artifact.id === release.recommendedArtifactId) ?? null;
  const releasedLabel = formatDate(release.releasedAt);
  const primaryCommandFile =
    recommended?.filename ?? "BrandOS_0.1.0-pre-alpha_x64-portable.exe";
  const hashCommand = `Get-FileHash .\\${primaryCommandFile} -Algorithm SHA256 | Format-List`;

  return (
    <div className="page download-page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="page-hero-copy">
            <p className="hero-pill">
              <span className="dot dot--emerald" aria-hidden />
              Distribution · Windows {release.channel} · {formatVersionLabel(release.version)}
            </p>
            <h1>
              Take the real desktop build <span className="title-em">for a spin.</span>
            </h1>
            <p className="page-lead">
              BrandOS Desktop is a local-first Windows application built with Rust, Tauri and
              React. Download the Pre-Alpha Prototype, open the Vela sample project, and verify
              every workflow this site claims.
            </p>
            <div className="page-hero-meta mono">
              <span>Windows 10 / 11 · 64-bit</span>
              <span>Portable EXE + setup EXE + .brandos sample</span>
              <span>SHA-256 published per artifact</span>
            </div>
          </div>

          <aside className="page-hero-card">
            <span className="mono page-hero-card-kicker">No account. No gate.</span>
            <h2>Direct distribution, verified in the open.</h2>
            <p>
              The Pre-Alpha Prototype is downloadable without a login. Each available file is served
              from an allowlisted artifact route with its computed SHA-256 shown before you
              download.
            </p>
            <Link href="/demo" className="text-link">
              No Windows machine? Open the concept demo
              <ArrowUpRight size={15} aria-hidden />
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section--download">
        <div className="container download-grid">
          <div className="download-main">
            {release.available && recommended && recommended.downloadUrl ? (
              <article className="release-card release-card--ready">
                <div className="release-card-top">
                  <span className="status-pill status-pill--live">
                    <span className="dot" aria-hidden />
                    Published · recommended
                  </span>
                  <span className="mono">
                    {release.channel} {formatVersionLabel(release.version)}
                    {releasedLabel ? ` · ${releasedLabel}` : ""}
                  </span>
                </div>
                <h2>{recommended.label}</h2>
                <p className="release-card-copy">{recommended.description}</p>

                <div className="release-download-row">
                  <a
                    href={recommended.downloadUrl}
                    className="btn btn--primary btn--lg"
                    download
                  >
                    <ArrowDownToLine size={17} aria-hidden />
                    Download {recommended.filename}
                  </a>
                  <div className="release-file-meta mono">
                    <span>{recommended.filename}</span>
                    <span>
                      {formatBytes(recommended.sizeBytes) ?? "Size computed at download"} ·{" "}
                      {recommended.format} · {recommended.platform}
                    </span>
                  </div>
                </div>

                {recommended.sha256 ? (
                  <div className="hash-box">
                    <div className="hash-box-text">
                      <span className="mono">SHA-256 · computed from the published file</span>
                      <code>{recommended.sha256}</code>
                    </div>
                    <CopyButton value={recommended.sha256} label="Copy hash" />
                  </div>
                ) : null}
              </article>
            ) : (
              <article className="release-card release-card--pending">
                <div className="release-card-top">
                  <span className="status-pill status-pill--amber">
                    <span className="dot" aria-hidden />
                    Package being staged
                  </span>
                  <span className="mono">
                    {release.channel} {formatVersionLabel(release.version)}
                  </span>
                </div>
                <h2>The Windows Pre-Alpha package is being staged for this server.</h2>
                <p className="release-card-copy">
                  The public product site and the concept demo are online now. The setup
                  installer, portable executable and sample project are in final packaging; the
                  download buttons, exact file sizes and SHA-256 hashes appear on this page the
                  moment each artifact is published.
                </p>
                <div className="release-pending-actions">
                  <Link href="/#updates" className="btn btn--primary btn--lg">
                    Get notified when it lands
                  </Link>
                  <Link href="/demo" className="btn btn--outline btn--lg">
                    Open concept demo
                    <ArrowUpRight size={16} aria-hidden />
                  </Link>
                </div>
                <ol className="stage-track" aria-label="Release staging steps">
                  <li className="is-current">
                    <span className="mono">01</span>
                    <strong>Final packaging</strong>
                    <span>Setup installer, portable executable and sample project</span>
                  </li>
                  <li>
                    <span className="mono">02</span>
                    <strong>Integrity pass</strong>
                    <span>SHA-256 and size computed per artifact</span>
                  </li>
                  <li>
                    <span className="mono">03</span>
                    <strong>Public download</strong>
                    <span>Buttons activate automatically on this page</span>
                  </li>
                </ol>
              </article>
            )}

            <article className="download-card">
              <div className="download-card-head">
                <div>
                  <span className="eyebrow">Package contents</span>
                  <h2>Every artifact in the Pre-Alpha release.</h2>
                </div>
                <span className="mono">v{release.version}</span>
              </div>

              <ul className="artifact-list">
                {release.artifacts.map((artifact) => (
                  <li key={artifact.id} className="artifact-row">
                    <span className="artifact-icon">{artifactIcon(artifact)}</span>
                    <div className="artifact-main">
                      <div className="artifact-title">
                        <h3>{artifact.label}</h3>
                        {artifact.recommended ? (
                          <span className="artifact-badge mono">Recommended</span>
                        ) : null}
                        <span className="artifact-badge artifact-badge--muted mono">
                          {artifact.format}
                        </span>
                      </div>
                      <p>{artifact.description}</p>
                      <div className="artifact-meta mono">
                        <span>{artifact.filename}</span>
                        <span>{artifact.platform}</span>
                        {artifact.available && artifact.sizeBytes !== null ? (
                          <span>{formatBytes(artifact.sizeBytes)}</span>
                        ) : null}
                      </div>
                      {artifact.available && artifact.sha256 ? (
                        <div className="artifact-hash">
                          <span className="mono">SHA-256</span>
                          <code>{artifact.sha256}</code>
                          <CopyButton value={artifact.sha256} label="Copy" />
                        </div>
                      ) : null}
                    </div>
                    <div className="artifact-action">
                      {artifact.available && artifact.downloadUrl ? (
                        <a
                          href={artifact.downloadUrl}
                          className="btn btn--outline btn--sm"
                          download
                        >
                          <ArrowDownToLine size={15} aria-hidden />
                          Download {artifact.filename}
                        </a>
                      ) : (
                        <span className="artifact-pending mono">
                          <Clock size={14} aria-hidden />
                          Awaiting artifact
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </article>

            <div className="download-two-col">
              <article className="download-card">
                <div className="download-card-head">
                  <div>
                    <span className="eyebrow">Verify before you run</span>
                    <h2>Check the SHA-256.</h2>
                  </div>
                  <ShieldCheck size={20} aria-hidden />
                </div>
                <p className="copy">
                  Compare the SHA-256 shown beside the file with the hash of the file you
                  downloaded. In PowerShell, run:
                </p>
                <div className="code-block">
                  <code>{hashCommand}</code>
                  <CopyButton value={hashCommand} label="Copy command" />
                </div>
                {release.signed ? (
                  <p className="download-note download-note--ok">
                    <CheckCircle2 size={16} aria-hidden />
                    This release is marked as code-signed in the release manifest.
                  </p>
                ) : (
                  <p className="download-note download-note--warn">
                    <Info size={16} aria-hidden />
                    The Pre-Alpha installer may be unsigned. If Windows SmartScreen shows a
                    publisher warning, confirm the SHA-256 first, then choose{" "}
                    <strong>More info → Run anyway</strong>.
                  </p>
                )}
                <p className="download-note">
                  <Info size={16} aria-hidden />
                  Only download BrandOS from <code>theBrandOS.tech/download</code>. We never ask
                  for a wallet, payment or account to install the Pre-Alpha Prototype.
                </p>
              </article>

              <article className="download-card">
                <div className="download-card-head">
                  <div>
                    <span className="eyebrow">Install in five steps</span>
                    <h2>From download to first project.</h2>
                  </div>
                </div>
                <ol className="install-steps">
                  <li>
                    <span className="mono">01</span>
                    Download the Windows portable executable (or setup installer) above.
                  </li>
                  <li>
                    <span className="mono">02</span>
                    Run the portable executable directly, or follow the setup installer steps.
                  </li>
                  <li>
                    <span className="mono">03</span>
                    Launch BrandOS Desktop.
                  </li>
                  <li>
                    <span className="mono">04</span>
                    Open <code>BrandOS_Sample.brandos</code> or create a new brand project.
                  </li>
                  <li>
                    <span className="mono">05</span>
                    Explore Canvas, Motion, Sound, Packaging, Iconography, Web and Export — then
                    compare the output with the concept demo.
                  </li>
                </ol>
              </article>
            </div>

            <div className="download-two-col">
              <article className="download-card">
                <div className="download-card-head">
                  <div>
                    <span className="eyebrow">Release notes</span>
                    <h2>What this Pre-Alpha includes.</h2>
                  </div>
                  <span className="mono">v{release.version}</span>
                </div>
                <ul className="release-notes">
                  {release.notes.map((note) => (
                    <li key={note}>
                      <CheckCircle2 size={16} aria-hidden />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="download-card">
                <div className="download-card-head">
                  <div>
                    <span className="eyebrow">Known limitations</span>
                    <h2>What this Pre-Alpha is not.</h2>
                  </div>
                </div>
                <ul className="release-notes release-notes--limits">
                  {release.knownLimitations.map((item) => (
                    <li key={item}>
                      <Info size={16} aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>

          <aside className="download-side">
            <div className="side-card">
              <span className="eyebrow">System requirements</span>
              <h2>Windows desktop.</h2>
              <ul className="side-list">
                {release.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="side-card">
              <span className="eyebrow">Release facts</span>
              <dl className="side-facts">
                <div>
                  <dt className="mono">Version</dt>
                  <dd className="mono">v{release.version}</dd>
                </div>
                <div>
                  <dt className="mono">Channel</dt>
                  <dd>{release.channel}</dd>
                </div>
                <div>
                  <dt className="mono">Published</dt>
                  <dd>{releasedLabel ?? "Staging"}</dd>
                </div>
                <div>
                  <dt className="mono">Signing</dt>
                  <dd>{release.signed ? "Code-signed" : "Unsigned Pre-Alpha"}</dd>
                </div>
                <div>
                  <dt className="mono">Integrity</dt>
                  <dd>SHA-256 per artifact</dd>
                </div>
              </dl>
            </div>

            <div className="side-card side-card--accent">
              <span className="eyebrow">Need help?</span>
              <h2>Talk to the founder.</h2>
              <p>
                Installation issue, eligibility question or agency pilot? Email{" "}
                <a href="mailto:contact@fullstackbrand.co">contact@fullstackbrand.co</a> and
                include your Windows version.
              </p>
              <Link href="/demo" className="btn btn--outline btn--sm">
                Open concept demo
                <ArrowUpRight size={15} aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
