"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileText,
  FolderOpen,
  Info,
  XCircle,
} from "lucide-react";
import Link from "next/link";

import { DEMO_BRAND, demoHandoverFiles } from "@/content/demo";
import type { DemoGraphPayload } from "@/lib/demo-graph";

import type { DemoTab } from "./types";

interface DemoHandoverProps {
  graph: DemoGraphPayload;
  onNavigate: (tab: DemoTab) => void;
}

const treeGroups = [
  { id: "00_manifest", label: "00_manifest/" },
  { id: "01_identity", label: "01_identity/" },
  { id: "02_iconography", label: "02_iconography/" },
] as const;

const previewOnly = [
  {
    group: "03_motion_sound/",
    file: "vela-reveal · 4.8 s",
    note: "Interactive preview — open Motion & sound",
    tab: "motion" as DemoTab,
  },
  {
    group: "04_web_graph/",
    file: "vela-handover-portal",
    note: "Live preview — you are inside it now",
    tab: "overview" as DemoTab,
  },
];

export function DemoHandover({ graph, onNavigate }: DemoHandoverProps) {
  return (
    <div className="handover-panel">
      <div className="panel-heading">
        <div>
          <p className="portal-kicker mono">Universal Export &amp; Handover / client package</p>
          <h2>Everything the client needs. Nothing left to guess.</h2>
        </div>
        <p>
          A BrandOS handover is more than a zip folder. Deliverables are organized by purpose,
          linked to provenance and checked for structural integrity before they leave the studio.
        </p>
      </div>

      <div className="handover-layout">
        <article className="handover-card handover-tree-card">
          <div className="asset-card-head">
            <span className="mono">Package contents / {DEMO_BRAND.exportLabel}</span>
            <span className="live-chip mono">
              <span className="dot" aria-hidden />
              Validated
            </span>
          </div>

          <dl className="handover-stats">
            <div>
              <dt className="mono">Files</dt>
              <dd>06</dd>
            </div>
            <div>
              <dt className="mono">Entities</dt>
              <dd>{String(graph.counts.nodes).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt className="mono">Links</dt>
              <dd>{String(graph.counts.edges).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt className="mono">Checks</dt>
              <dd>
                {graph.validation.passed}/{graph.validation.total}
              </dd>
            </div>
          </dl>

          <div className="handover-tree">
            <div className="handover-root mono">
              <FolderOpen size={16} aria-hidden />
              vela-handover/
            </div>

            {treeGroups.map((group) => {
              const files = demoHandoverFiles.filter((file) => file.group === group.id);
              return (
                <div key={group.id} className="handover-group">
                  <div className="handover-group-title mono">{group.label}</div>
                  <ul>
                    {files.map((file) => (
                      <li key={file.slug}>
                        <a href={`/api/demo/assets/${file.slug}`} className="handover-file" download>
                          <FileText size={15} aria-hidden />
                          <span className="handover-file-name">{file.name}</span>
                          <span className="handover-file-meta">{file.meta}</span>
                          <Download size={14} aria-hidden />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {previewOnly.map((item) => (
              <div key={item.group} className="handover-group">
                <div className="handover-group-title mono">{item.group}</div>
                <ul>
                  <li>
                    <button
                      type="button"
                      className="handover-file handover-file--button"
                      onClick={() => onNavigate(item.tab)}
                    >
                      <span className="handover-preview-dot" aria-hidden />
                      <span className="handover-file-name">{item.file}</span>
                      <span className="handover-file-meta">{item.note}</span>
                      <ArrowUpRight size={14} aria-hidden />
                    </button>
                  </li>
                </ul>
              </div>
            ))}

            <div className="handover-group handover-group--alpha">
              <div className="handover-group-title mono">05_desktop_pre_alpha/</div>
              <p>
                Native <code>.brandos</code> project, recorded audio masters, batch multi-format
                exports inside native branded OS folders, and the full exported portal ship inside
                the Windows desktop build.
              </p>
              <Link href="/download" className="portal-text-btn">
                Go to the Pre-Alpha download
                <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
          </div>

          <div className="handover-actions">
            <a href="/api/demo/assets/manifest" className="portal-btn portal-btn--ink portal-btn--sm" download>
              <Download size={15} aria-hidden />
              Download handover manifest
            </a>
            <a href="/api/demo/assets/tokens" className="portal-btn portal-btn--ghost portal-btn--sm" download>
              <Download size={15} aria-hidden />
              Download tokens
            </a>
          </div>
        </article>

        <article className="handover-card handover-checks-card">
          <div className="asset-card-head">
            <span className="mono">Handover contract / structural validation</span>
            <span className={graph.validation.valid ? "live-chip mono" : "status-pill status-pill--danger"}>
              <span className="dot" aria-hidden />
              {graph.validation.passed}/{graph.validation.total} passed
            </span>
          </div>

          <ul className="handover-checks">
            {graph.validation.checks.map((check) => (
              <li key={check.id} className={check.passed ? "is-pass" : "is-fail"}>
                <span className="handover-check-icon" aria-hidden>
                  {check.passed ? <CheckCircle2 size={19} /> : <XCircle size={19} />}
                </span>
                <span className="handover-check-text">
                  <strong>{check.label}</strong>
                  <span>{check.detail}</span>
                </span>
                <span className="handover-check-state mono">
                  {check.passed ? "Pass" : "Fail"}
                </span>
              </li>
            ))}
          </ul>

          <div className="handover-verify-note">
            <Info size={16} aria-hidden />
            <p>
              These checks are computed by the manifest API from the same graph data used in this
              page. The live API proof is available in the{" "}
              <button type="button" className="portal-inline-btn" onClick={() => onNavigate("graph")}>
                Dependency graph
              </button>{" "}
              panel.
            </p>
          </div>
        </article>
      </div>

      <div className="handover-sample-note">
        <div>
          <span className="portal-kicker mono">About this sample delivery</span>
          <h3>Browser-native recreation, built for instant inspection.</h3>
          <p>
            Vela is a fictional brand. This page recreates the BrandOS HTML Client Delivery Portal
            experience natively in the browser so judges on macOS, Linux or mobile can inspect the
            output without installing Windows software. The Windows Pre-Alpha Prototype generates
            the full static export from a real <code>.brandos</code> project.
          </p>
        </div>
        <div className="handover-sample-actions">
          <button
            type="button"
            className="portal-btn portal-btn--ink portal-btn--sm"
            onClick={() => onNavigate("graph")}
          >
            Inspect the dependency graph
            <span aria-hidden>→</span>
          </button>
          <Link href="/download" className="portal-btn portal-btn--ghost portal-btn--sm">
            Download Windows Pre-Alpha
            <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
