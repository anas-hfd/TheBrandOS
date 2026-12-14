"use client";

import { ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { CopyButton } from "@/components/ui/CopyButton";
import { DEMO_BRAND, demoHandoverFiles, type DemoColor } from "@/content/demo";
import type { DemoGraphPayload } from "@/lib/demo-graph";
import { cn } from "@/lib/utils";

import { VelaAppIcon, VelaMark } from "./VelaMark";

type LockupMode = "horizontal" | "stacked" | "icon";

const lockupModes: Array<{ id: LockupMode; label: string }> = [
  { id: "horizontal", label: "Horizontal" },
  { id: "stacked", label: "Stacked" },
  { id: "icon", label: "App icon" },
];

const typeSpecimens = [
  { role: "Display", family: "Geist Serif", sample: "Aa", className: "type-sample--serif", usage: "Headlines, packaging fronts, campaign lines" },
  { role: "Interface", family: "Geist Sans", sample: "Aa", className: "type-sample--sans", usage: "Body copy, navigation and labels" },
  { role: "Technical", family: "Geist Mono", sample: "Aa", className: "type-sample--mono", usage: "Batch codes, provenance and metadata" },
];

export function DemoAssets({ graph }: { graph: DemoGraphPayload }) {
  const [mode, setMode] = useState<LockupMode>("horizontal");

  return (
    <div className="assets-panel">
      <div className="panel-heading">
        <div>
          <p className="portal-kicker mono">Brand assets / resolved from Brand Universe</p>
          <h2>One mark, rendered from source.</h2>
        </div>
        <p>
          The symbol is the canonical vector master. The wordmark, app icon, folder family and
          every other deliverable resolve back to it and to the five color tokens.
        </p>
      </div>

      <div className="assets-layout">
        <article className="asset-hero">
          <div className="asset-card-head">
            <span className="mono">01 / Primary lockup</span>
            <span className="live-chip mono">
              <span className="dot" aria-hidden />
              Live vector
            </span>
          </div>

          <div className="lockup-toggle" role="group" aria-label="Preview lockup variant">
            {lockupModes.map((item) => (
              <button
                key={item.id}
                type="button"
                className={cn("lockup-toggle-btn", mode === item.id && "is-active")}
                aria-pressed={mode === item.id}
                onClick={() => setMode(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className={`lockup-stage lockup-stage--${mode}`}>
            <span className="lockup-grid" aria-hidden />
            {mode === "icon" ? (
              <VelaAppIcon size={172} />
            ) : mode === "stacked" ? (
              <div className="lockup lockup--stacked">
                <VelaMark size={88} tone="ink" />
                <span className="lockup-word">vela</span>
                <span className="lockup-tag">Botanicals for slow mornings</span>
              </div>
            ) : (
              <div className="lockup lockup--horizontal">
                <VelaMark size={82} tone="ink" />
                <span className="lockup-word">vela</span>
                <span className="lockup-tag">Botanicals for slow mornings</span>
              </div>
            )}
          </div>

          <dl className="asset-specs">
            <div>
              <dt className="mono">Vector master</dt>
              <dd>120 × 120 artboard</dd>
            </div>
            <div>
              <dt className="mono">Construction</dt>
              <dd>3 paths + signal dot</dd>
            </div>
            <div>
              <dt className="mono">Provenance</dt>
              <dd>Canvas Separate Layers</dd>
            </div>
          </dl>

          <div className="asset-hero-actions">
            <a href="/api/demo/assets/symbol" className="portal-btn portal-btn--ink portal-btn--sm" download>
              <Download size={15} aria-hidden />
              Download symbol SVG
            </a>
            <a href="/api/demo/assets/wordmark" className="portal-btn portal-btn--ghost portal-btn--sm" download>
              <Download size={15} aria-hidden />
              Wordmark SVG
            </a>
          </div>
        </article>

        <div className="asset-side">
          <article className="asset-card">
            <div className="asset-card-head">
              <span className="mono">02 / Color tokens</span>
              <span className="mono asset-count">{DEMO_BRAND.colors.length} tokens</span>
            </div>
            <ul className="swatch-list">
              {DEMO_BRAND.colors.map((color: DemoColor) => (
                <li key={color.name} className="swatch-row">
                  <span
                    className="swatch-chip"
                    style={{ backgroundColor: color.hex, color: color.ink }}
                    aria-hidden
                  >
                    Aa
                  </span>
                  <span className="swatch-info">
                    <strong>{color.name}</strong>
                    <span className="mono">{color.hex}</span>
                    <span className="swatch-role">{color.role}</span>
                  </span>
                  <CopyButton value={color.hex} label="Copy hex" className="copy-button--portal" />
                </li>
              ))}
            </ul>
          </article>

          <article className="asset-card">
            <div className="asset-card-head">
              <span className="mono">03 / Typography</span>
              <span className="mono asset-count">3 roles</span>
            </div>
            <ul className="type-list">
              {typeSpecimens.map((item) => (
                <li key={item.role} className="type-row">
                  <span className={`type-sample ${item.className}`} aria-hidden>
                    {item.sample}
                  </span>
                  <span className="type-info">
                    <strong>{item.role} · {item.family}</strong>
                    <span>{item.usage}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>

      <article className="asset-downloads">
        <div className="asset-card-head">
          <span className="mono">04 / Downloadable assets in this sample handover</span>
          <a href="/api/demo/assets/manifest" className="portal-text-btn" download>
            Download manifest
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>
        <div className="download-grid">
          {demoHandoverFiles.map((file) => (
            <a
              key={file.slug}
              href={`/api/demo/assets/${file.slug}`}
              className="download-row"
              download
            >
              <span className="download-row-icon" aria-hidden>
                <Download size={17} />
              </span>
              <span className="download-row-text">
                <strong>{file.name}</strong>
                <span>{file.meta}</span>
              </span>
              <span className="download-row-group mono">{file.group}</span>
            </a>
          ))}
        </div>
        <p className="asset-download-note">
          Generated live by the site API and served as attachments. Motion, sound and packaging
          are interactive previews in this browser demo; the desktop Pre-Alpha Prototype packages
          the full project files from BrandOS.{" "}
          <Link href="/download" className="portal-text-btn">
            Download the Windows Pre-Alpha
          </Link>
        </p>
      </article>

      <p className="validation-line mono">
        <span className="dot dot--tide" aria-hidden />
        {graph.validation.passed}/{graph.validation.total} handover checks passed ·{" "}
        {graph.counts.nodes} entities · {graph.counts.edges} provenance links
      </p>
    </div>
  );
}
