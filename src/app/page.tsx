import {
  ArrowDownToLine,
  ArrowUpRight,
  Boxes,
  Cpu,
  GitBranch,
  HardDrive,
  Play,
} from "lucide-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";

import { AiSection } from "@/components/home/AiSection";
import { ArchitectureSection } from "@/components/home/ArchitectureSection";
import { FounderSection } from "@/components/home/FounderSection";
import { HeroUniverse } from "@/components/home/HeroUniverse";
import { ProblemSection, WorkflowBand } from "@/components/home/ProblemSection";
import { StatusMatrix } from "@/components/home/StatusMatrix";
import { StudioShowcase } from "@/components/home/StudioShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoSlot } from "@/components/ui/VideoSlot";
import { siteConfig } from "@/content/site";
import { statusNote } from "@/content/status";
import { resolveMediaSource } from "@/lib/media";
import { getReleaseMeta } from "@/lib/release";
import { formatVersionLabel } from "@/lib/utils";

import "@/styles/home.css";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const productChapters = [
  { time: "0:00", label: "Canvas — draw the BrandOS vector mark" },
  { time: "0:15", label: "Motion — import Separate Layers, then play" },
  { time: "0:35", label: "Sound — synchronized Motion preview" },
  { time: "0:50", label: "Iconography — native branded folders & business tree" },
  { time: "1:05", label: "Web, batch multi-format export & HTML portal" },
  { time: "1:20", label: "Closing card — BYO-AI Universe & voice continuity" },
];

export default async function HomePage() {
  const release = await getReleaseMeta();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const introFilm = await resolveMediaSource(
    "/media/intro-film.mp4",
    "INTRO_FILM_URL",
    ["MUX_INTRO_PLAYBACK_ID", "MUX_DEMO_PLAYBACK_ID"],
  );
  const productDemo = await resolveMediaSource(
    "/media/product-demo.mp4",
    "PRODUCT_DEMO_URL",
    "MUX_PRODUCT_PLAYBACK_ID",
  );

  const softwareApp: Record<string, unknown> = {
    "@type": "SoftwareApplication",
    "@id": `${siteConfig.url}/#software`,
    name: "BrandOS",
    applicationCategory: "DesignApplication",
    applicationSubCategory: "Brand operating system",
    operatingSystem: "Windows 10, Windows 11",
    softwareVersion: release.version,
    description: siteConfig.description,
    url: siteConfig.url,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@id": `${siteConfig.url}/#organization`,
    },
    featureList: [
      "Local-first desktop core built with Rust, Tauri and React",
      "Canvas to Motion separate-layers pipeline",
      "Sound Studio with synchronized Motion preview",
      "Packaging, native branded OS folders, batch multi-format export & HTML Client Delivery Portal",
      "Canonical Brand Universe and dependency graph",
    ],
  };
  if (release.available) {
    softwareApp.downloadUrl = `${siteConfig.url}/download`;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.legalName,
        url: siteConfig.url,
        email: siteConfig.email,
        logo: `${siteConfig.url}/brandos-mark.svg`,
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        alternateName: siteConfig.domain,
        url: siteConfig.url,
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
      softwareApp,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-backdrop" aria-hidden>
          <span className="hero-grid" />
          <span className="hero-glow" />
          <span className="hero-glow hero-glow--emerald" />
        </div>

        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-pill">
              <span className="dot dot--pulse" aria-hidden />
              <span>Local-first brand operating system</span>
              <span className="hero-pill-sep" aria-hidden />
              <span className="hero-pill-extra">Built in Rust, Tauri &amp; React</span>
            </p>

            <h1 id="hero-title" className="hero-title">
              A brand is a <span className="hero-accent">system.</span>
              <span className="hero-title-rest">Not a folder of disconnected files.</span>
            </h1>

            <p className="hero-lead">
              BrandOS is a unified, local-first operating system for building, animating,
              scoring, staging, deploying and delivering an entire brand from one connected
              source of truth — architected for domain-native AI across every creative studio.
            </p>

            <div className="hero-actions">
              <Link href="/download" className="btn btn--primary btn--lg">
                <ArrowDownToLine size={17} aria-hidden />
                Download Windows Pre-Alpha
              </Link>
              <Link href="/demo" className="btn btn--outline btn--lg">
                Open concept demo
                <ArrowUpRight size={17} aria-hidden />
              </Link>
            </div>

            <div className="hero-subactions">
              <div className="hero-film-links">
                <a href="#intro-film" className="hero-film-link">
                  <span className="hero-film-play" aria-hidden>
                    <Play size={11} fill="currentColor" strokeWidth={0} />
                  </span>
                  Watch the concept intro video
                  <span className="mono">01:00</span>
                </a>
                <a href="#product-film" className="hero-film-link">
                  <span className="hero-film-play" aria-hidden>
                    <Play size={11} fill="currentColor" strokeWidth={0} />
                  </span>
                  Watch the explanatory video
                  <span className="mono">01:30</span>
                </a>
              </div>
              <span className="hero-footnote mono">
                Windows 10 / 11 · 64-bit · {release.channel} ·{" "}
                {formatVersionLabel(release.version)}
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <HeroUniverse />
          </div>
        </div>

        <div className="container">
          <dl className="spec-strip" aria-label="BrandOS technical specifications">
            <div className="spec-item">
              <dt>
                <span className="spec-index mono">01</span>
                <HardDrive size={16} aria-hidden />
                <span>100% local-first</span>
              </dt>
              <dd>
                Durable <code>.brandos</code> project container on disk.
              </dd>
            </div>
            <div className="spec-item">
              <dt>
                <span className="spec-index mono">02</span>
                <Boxes size={16} aria-hidden />
                <span>7 connected studios</span>
              </dt>
              <dd>Canvas, Motion, Sound, Packaging, Web, Iconography &amp; Export.</dd>
            </div>
            <div className="spec-item">
              <dt>
                <span className="spec-index mono">03</span>
                <GitBranch size={16} aria-hidden />
                <span>1 dependency graph</span>
              </dt>
              <dd>Canonical provenance linking every derivative to its source.</dd>
            </div>
            <div className="spec-item">
              <dt>
                <span className="spec-index mono">04</span>
                <Cpu size={16} aria-hidden />
                <span>AI-ready core</span>
                <span className="spec-next mono">Next milestone</span>
              </dt>
              <dd>Architected for brand-governed AI &amp; voice continuity.</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── Film 01: Intro ───────────────────────────────────────────── */}
      <section id="intro-film" className="film-section film-section--intro">
        <div className="container film-intro-grid">
          <div className="film-copy">
            <p className="section-kicker">
              <span className="section-index">Film 01</span>
              <span className="eyebrow">Concept intro video · 60 seconds</span>
            </p>
            <h2 className="film-title">
              Seven tools.
              <br />
              Zero memory.
              <br />
              <span className="title-em">One connected system.</span>
            </h2>
            <p className="copy">
              A 60-second introduction to the fragmentation tax — and why a brand should behave
              like one connected system instead of a trail of disconnected exports.
            </p>
            <ul className="film-points">
              <li>
                <span className="mono">00:00</span>
                Why brand work fractures across tools
              </li>
              <li>
                <span className="mono">00:20</span>
                What a shared Brand Universe changes
              </li>
              <li>
                <span className="mono">00:40</span>
                Create. Connect. Deliver.
              </li>
            </ul>
          </div>

          <VideoSlot
            slotNumber="01"
            eyebrow="Concept intro video · the BrandOS thesis"
            title="A brand is a system."
            duration="01:00"
            poster="/media/poster-intro.svg"
            posterAlt="Editorial poster for the BrandOS concept intro video: typography reads 'A brand is a system' beside an orbital system diagram."
            src={introFilm.src}
            muxPlaybackId={introFilm.muxPlaybackId}
            available={introFilm.available}
            unavailableLabel="In final cut"
            pendingTitle="The concept intro video is in final cut."
            pendingCopy="It sets up the fragmentation problem and the BrandOS thesis in one minute. While the video is being finished, the concept demo is open and fully interactive."
            pendingCta={{ label: "Open concept demo", href: "/demo" }}
            caption="Concept intro video · 60 seconds · 1080p. This video is conceptual; product proof lives in the concept demo and the explanatory desktop video below."
          />
        </div>
      </section>

      {/* ── Problem + workflow ───────────────────────────────────────── */}
      <ProblemSection />
      <WorkflowBand />

      {/* ── Studios ──────────────────────────────────────────────────── */}
      <section id="studios" className="section section--studios">
        <div className="container">
          <SectionHeading
            index="02"
            eyebrow="The BrandOS workspace"
            title={
              <>
                Seven specialized studios.{" "}
                <span className="title-em">One shared source of truth.</span>
              </>
            }
            lead={
              <p>
                Every studio reads from the same Brand Universe — sharing canonical vector
                geometry, color and typography tokens, a unified temporal playhead and one shared
                3D infrastructure.
              </p>
            }
          />

          <StudioShowcase />

          <div className="studios-note">
            <p>
              <strong>Real product, not a mockup.</strong> The Windows Pre-Alpha Prototype is the
              source of truth; the browser handover at <code>/demo</code> is a live sample of its
              output.
            </p>
            <Link href="/demo" className="text-link">
              Open concept demo
              <ArrowUpRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Film 02: Desktop walkthrough ─────────────────────────────── */}
      <section id="product-film" className="film-section film-section--product">
        <div className="container">
          <div className="product-film-head">
            <div>
              <p className="section-kicker">
                <span className="section-index">Film 02</span>
                <span className="eyebrow">Explanatory video · 90 seconds</span>
              </p>
              <h2 className="film-title">
                Inside BrandOS —{" "}
                <span className="title-em">a connected creative workflow.</span>
              </h2>
            </div>
            <p className="copy">
              A 90-second, unedited 1080p desktop walkthrough of the workflows running in the
              Pre-Alpha Prototype: Canvas, Motion with Separate Layers, Sound sync, native branded
              folders, batch export, Web Studio, the dependency graph and the exported HTML portal.
              No unfinished archetypes, no fabricated UI.
            </p>
          </div>

          <VideoSlot
            slotNumber="02"
            eyebrow="Explanatory video · desktop walkthrough"
            title="Inside BrandOS — from Canvas to client handover."
            duration="01:30"
            poster="/media/poster-demo.svg"
            posterAlt="Editorial poster for the BrandOS explanatory video, listing the Canvas, Motion, Sound, Iconography, Web, Graph and Handover chapters."
            src={productDemo.src}
            muxPlaybackId={productDemo.muxPlaybackId}
            available={productDemo.available}
            unavailableLabel="In final capture"
            pendingTitle="The explanatory video is in final capture."
            pendingCopy="It records one real project moving through the Pre-Alpha studios — Canvas, Motion, Sound, native branded folders, batch export, Web, the graph and the exported portal. For now, the concept demo lets you inspect the same output in your browser."
            pendingCta={{ label: "Open concept demo", href: "/demo" }}
            chapters={productChapters}
            caption="Explanatory video · 90 seconds · 1080p unedited desktop capture. Only workflows running in the Windows Pre-Alpha Prototype appear in this video."
          />
        </div>
      </section>

      {/* ── AI vision ────────────────────────────────────────────────── */}
      <AiSection />

      {/* ── Architecture ─────────────────────────────────────────────── */}
      <ArchitectureSection />

      {/* ── Build status ─────────────────────────────────────────────── */}
      <section id="status" className="section section--status">
        <div className="container">
          <SectionHeading
            index="04"
            eyebrow="Transparent build status"
            title={
              <>
                What works today. <span className="title-em">What comes next.</span>
              </>
            }
            lead={
              <>
                <p>
                  {statusNote}
                </p>
                <p>
                  Technical investors verify. So we separate ruthlessly: what is running in the
                  Pre-Alpha Prototype, what is in the active sprint, and what belongs to the next
                  milestone. No roadmap item is dressed up as shipped.
                </p>
              </>
            }
          />
          <StatusMatrix />
        </div>
      </section>

      {/* ── Founder, final CTA & updates ─────────────────────────────── */}
      <FounderSection version={release.version} channel={release.channel} />
    </>
  );
}
