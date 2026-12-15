import { ArrowUpRight, CheckCircle2, Clock, GitCommitHorizontal } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { changelogEntries } from "@/content/changelog";
import { getReleaseMeta } from "@/lib/release";
import { formatDate, formatVersionLabel } from "@/lib/utils";

import "@/styles/pages.css";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "BrandOS shipping proof: the chronological milestone log from Canonical Asset Resolution and Brand Universe through Packaging, Hybrid Motion, Sound Sync and Universal Handover.",
  alternates: { canonical: "/changelog" },
  openGraph: {
    type: "website",
    title: "BrandOS Changelog — Milestone Shipping Proof",
    description:
      "Chronological engineering milestones from Canonical Asset Resolution and Brand Universe to Motion V2, Sound Sync and Universal Handover.",
    url: "/changelog",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "BrandOS Changelog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandOS Changelog — Milestone Shipping Proof",
    description:
      "Chronological engineering milestones from Canonical Asset Resolution and Brand Universe to Motion V2, Sound Sync and Universal Handover.",
    images: ["/og-image.png"],
  },
};

export default async function ChangelogPage() {
  const release = await getReleaseMeta();
  const shipped = changelogEntries.filter((entry) => entry.stage === "shipped").length;

  return (
    <div className="page changelog-page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="page-hero-copy">
            <p className="hero-pill">
              <span className="dot dot--emerald" aria-hidden />
              Shipping proof · ordered by build sequence
            </p>
            <h1>
              Shipping proof, <span className="title-em">not slideware.</span>
            </h1>
            <p className="page-lead">
              BrandOS is being built milestone by milestone, not positioned in a weekend. Each
              entry below maps to a tagged step in the desktop build — from canonical asset
              resolution to a client-ready handover.
            </p>
            <div className="page-hero-meta mono">
              <span>{changelogEntries.length} milestones</span>
              <span>{shipped} in Pre-Alpha Prototype</span>
              <span>1 active sprint</span>
              <span>Windows desktop · Rust + Tauri + React</span>
            </div>
          </div>

          <aside className="page-hero-card changelog-current">
            <span className="mono page-hero-card-kicker">Current build</span>
            <h2>
              {release.channel} · {formatVersionLabel(release.version)}
            </h2>
            <p>
              The public site, the interactive handover demo and the desktop Pre-Alpha Prototype
              ship on one story. BrandOS is in active early development; the log below is the path
              that got here.
            </p>
            <div className="changelog-current-stats">
              <div>
                <span className="mono">Shipped</span>
                <strong>{String(shipped).padStart(2, "0")}</strong>
              </div>
              <div>
                <span className="mono">In sprint</span>
                <strong>01</strong>
              </div>
              <div>
                <span className="mono">Next</span>
                <strong>AI</strong>
              </div>
            </div>
            <Link href="/download" className="text-link">
              Download the Pre-Alpha Prototype
              <ArrowUpRight size={15} aria-hidden />
            </Link>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container changelog-layout">
          <ol className="changelog-list">
            {changelogEntries.map((entry) => {
              const dateLabel = formatDate(entry.date);
              return (
                <li key={entry.milestone} className="log-entry">
                  <div className="log-rail" aria-hidden>
                    <span className={entry.stage === "active" ? "log-dot log-dot--active" : "log-dot"}>
                      {entry.stage === "active" ? <Clock size={14} /> : <CheckCircle2 size={14} />}
                    </span>
                  </div>

                  <article className="log-card">
                    <div className="log-card-top">
                      <span className="log-milestone mono">Milestone {entry.milestone}</span>
                      <div className="log-tags">
                        {entry.tag ? (
                          <span className="log-tag mono">
                            <GitCommitHorizontal size={13} aria-hidden />
                            {entry.tag}
                          </span>
                        ) : null}
                        {entry.stage === "active" ? (
                          <span className="status-pill status-pill--amber">
                            <span className="dot" aria-hidden />
                            In active sprint
                          </span>
                        ) : (
                          <span className="status-pill status-pill--live">
                            <span className="dot" aria-hidden />
                            Pre-Alpha Prototype
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="log-card-head">
                      <h2>{entry.title}</h2>
                      <span className="log-date mono">
                        {dateLabel ?? `Build sequence ${entry.milestone}`}
                      </span>
                    </div>
                    <p className="log-summary">{entry.summary}</p>
                    <ul className="log-details">
                      {entry.details.map((detail) => (
                        <li key={detail}>
                          <CheckCircle2 size={15} aria-hidden />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ol>

          <aside className="changelog-aside">
            <div className="side-card">
              <span className="eyebrow">How to read this log</span>
              <h2>Build sequence first.</h2>
              <p>
                Entries are ordered by development sequence. Tagged milestones show their build
                tag; dated release notes and commit links are added as each public release is
                published.
              </p>
            </div>
            <div className="side-card side-card--accent">
              <span className="eyebrow">Verify the claims</span>
              <h2>Don&apos;t take the log&apos;s word for it.</h2>
              <p>
                Every shipped item is either in the Windows Pre-Alpha Prototype or on display in the
                live handover portal. The roadmap items stay in the amber column.
              </p>
              <div className="changelog-aside-actions">
                <Link href="/demo" className="btn btn--outline btn--sm">
                  Open concept demo
                  <ArrowUpRight size={15} aria-hidden />
                </Link>
                <Link href="/#status" className="text-link">
                  See the live status matrix
                  <ArrowUpRight size={15} aria-hidden />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
