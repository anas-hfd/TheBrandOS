"use client";

import { CheckCircle2, Download, XCircle } from "lucide-react";
import type { CSSProperties } from "react";

import type { DemoGraphPayload } from "@/lib/demo-graph";

import { FolderIcon, VelaAppIcon, VelaMark } from "./VelaMark";
import type { DemoTab } from "./types";

interface DemoOverviewProps {
  graph: DemoGraphPayload;
  onNavigate: (tab: DemoTab) => void;
}

const handoverSurfaces: Array<{
  id: DemoTab;
  index: string;
  title: string;
  copy: string;
}> = [
  {
    id: "assets",
    index: "01",
    title: "Brand assets",
    copy: "Vector mark, lockup variants, downloadable SVG masters and the five canonical color tokens.",
  },
  {
    id: "motion",
    index: "02",
    title: "Motion & sound",
    copy: "Play the 4.8-second logo reveal, scrub the shared timebase and hear the synthesized sonic ID.",
  },
  {
    id: "icons",
    index: "03",
    title: "Iconography",
    copy: "Inspect the branded OS folder family across 512, 256, 128 and 32 pixel targets.",
  },
  {
    id: "graph",
    index: "04",
    title: "Dependency graph",
    copy: "Select any entity, trace its sources and see every deliverable affected downstream.",
  },
  {
    id: "handover",
    index: "05",
    title: "Handover package",
    copy: "Contract checks, provenance manifest and the downloadable files in this sample delivery.",
  },
];

export function DemoOverview({ graph, onNavigate }: DemoOverviewProps) {
  return (
    <div className="overview">
      <div className="overview-hero">
        <div className="overview-copy">
          <p className="portal-kicker mono">
            <span className="dot dot--signal" aria-hidden />
            Sample handover · Vela Botanicals
          </p>
          <h1>A slower kind of morning.</h1>
          <p className="overview-lead">
            Cold-pressed citrus and botanicals, bottled in signal orange. Vela is a fictional
            brand used to show how a complete identity moves through BrandOS — from a single
            vector mark to a scored reveal, OS folders, a web hero and one traceable handover.
          </p>

          <div className="overview-actions">
            <button
              type="button"
              className="portal-btn portal-btn--ink"
              onClick={() => onNavigate("graph")}
            >
              Trace the dependency graph
              <span aria-hidden>→</span>
            </button>
            <button
              type="button"
              className="portal-btn portal-btn--ghost"
              onClick={() => onNavigate("motion")}
            >
              Play the logo reveal
              <span aria-hidden>▶</span>
            </button>
          </div>

          <dl className="overview-stats">
            <div>
              <dt className="mono">Entities</dt>
              <dd>{String(graph.counts.nodes).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt className="mono">Provenance links</dt>
              <dd>{String(graph.counts.edges).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt className="mono">Contract checks</dt>
              <dd>
                {String(graph.validation.passed).padStart(2, "0")}/
                {String(graph.validation.total).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="mono">Live downloads</dt>
              <dd>06</dd>
            </div>
          </dl>
        </div>

        <div className="overview-visual" aria-label="Vela sample brand key visual">
          <div className="overview-poster">
            <span className="mono overview-poster-top">VELA / EDITION 01 — SIGNAL</span>
            <span className="overview-sun" aria-hidden />
            <span className="overview-poster-arc" aria-hidden />
            <div className="overview-lockup">
              <VelaMark size={72} tone="light" />
              <span className="overview-word">vela</span>
            </div>
            <span className="overview-poster-tag mono">Botanicals for slow mornings</span>
            <span className="overview-poster-code mono">BATCH 001 · 250 ML</span>
          </div>

          <div className="overview-minis">
            <div className="overview-mini overview-mini--icon">
              <VelaAppIcon size={52} />
              <span className="mono">App icon</span>
            </div>
            <div className="overview-mini overview-mini--folder">
              <FolderIcon size={58} />
              <span className="mono">OS folder</span>
            </div>
            <div className="overview-mini overview-mini--palette">
              <span className="mini-swatches" aria-hidden>
                {graph.brand.colors.map((color) => (
                  <span
                    key={color.name}
                    style={{ backgroundColor: color.hex } as CSSProperties}
                  />
                ))}
              </span>
              <span className="mono">5 tokens</span>
            </div>
          </div>
        </div>
      </div>

      <div className="overview-section-head">
        <div>
          <span className="portal-kicker mono">Inspect the output</span>
          <h2>Inside this handover</h2>
        </div>
        <p>Open any surface. Everything resolves from the same Brand Universe.</p>
      </div>

      <div className="overview-nav-grid">
        {handoverSurfaces.map((surface) => (
          <button
            key={surface.id}
            type="button"
            className={`overview-tile overview-tile--${surface.id}`}
            onClick={() => onNavigate(surface.id)}
          >
            <span className="overview-tile-top mono">
              <span>{surface.index}</span>
              <span aria-hidden>↗</span>
            </span>
            <span className="overview-tile-title">{surface.title}</span>
            <span className="overview-tile-copy">{surface.copy}</span>
            <span className="overview-tile-foot mono">Open surface</span>
          </button>
        ))}
      </div>

      <div className="overview-validation">
        <div className="overview-validation-head">
          <p className="portal-kicker mono">
            <CheckCircle2 size={14} aria-hidden />
            Handover contract · verified at export
          </p>
          <h2>
            {graph.validation.passed} of {graph.validation.total} structural checks pass.
          </h2>
          <p>
            The same validation runs in the handover manifest API and is exposed live in the
            graph panel. Inspection is not a mock-up: every edge below is checked for resolution,
            provenance, delivery reachability and cycles.
          </p>
          <button
            type="button"
            className="portal-text-btn"
            onClick={() => onNavigate("handover")}
          >
            Read the checks and download the manifest
            <span aria-hidden>→</span>
          </button>
        </div>
        <ul className="overview-check-list">
          {graph.validation.checks.map((check) => (
            <li key={check.id} className={check.passed ? "is-pass" : "is-fail"}>
              <span className="overview-check-icon" aria-hidden>
                {check.passed ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
              </span>
              <span>
                <strong>{check.label}</strong>
                <span>{check.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="overview-sample-note">
        <Download size={15} aria-hidden />
        <p>
          <strong>About this demo:</strong> Vela is a fictional sample brand. This page is a
          browser-native recreation of BrandOS&apos;s exported HTML Client Delivery Portal, built
          to run live on theBrandOS.tech without an install. Motion and sound are synthesized in
          your browser.
        </p>
      </div>
    </div>
  );
}
