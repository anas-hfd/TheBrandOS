"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { useState } from "react";

import {
  demoFolderCategories,
  demoFolderSizeMeta,
  demoFolderSizes,
  type DemoFolderSize,
} from "@/content/demo";
import { cn } from "@/lib/utils";

import { FolderIcon } from "./VelaMark";

export function DemoIconography() {
  const [selectedSize, setSelectedSize] = useState<DemoFolderSize>(512);
  const meta = demoFolderSizeMeta[selectedSize];

  return (
    <div className="icons-panel">
      <div className="panel-heading">
        <div>
          <p className="portal-kicker mono">Brand Iconography / 4-size OS folder studio</p>
          <h2>One mark. Every folder size.</h2>
        </div>
        <p>
          The branded handover folder is generated from the same Canvas mark and palette. Select
          a target size to inspect the live vector render — 512, 256, 128 and 32 pixels.
        </p>
      </div>

      <div className="icons-layout">
        <article className="icon-stage">
          <div className="asset-card-head">
            <span className="mono">Folder master / {meta.label}</span>
            <span className="live-chip mono">
              <span className="dot" aria-hidden />
              Vector render
            </span>
          </div>

          <div className={cn("icon-stage-canvas", selectedSize <= 32 && "has-zoom")}>
            <span className="icon-stage-grid" aria-hidden />
            {selectedSize <= 32 ? (
              <div className="icon-zoom">
                <FolderIcon size={132} />
                <span className="mono">4× inspection</span>
              </div>
            ) : null}
            <div className="icon-actual">
              <FolderIcon size={meta.display} />
              <span className="mono">
                {selectedSize === 512
                  ? "512 master · scaled to fit"
                  : `${selectedSize} px · rendered at 1:1`}
              </span>
            </div>
          </div>

          <div className="icon-stage-foot">
            <span>{meta.usage}</span>
            <a href="/api/demo/assets/folder" className="portal-btn portal-btn--ink portal-btn--sm" download>
              <Download size={15} aria-hidden />
              Download folder SVG
            </a>
          </div>
        </article>

        <div className="icon-sizes" role="group" aria-label="Folder icon target sizes">
          {demoFolderSizes.map((size) => {
            const sizeMeta = demoFolderSizeMeta[size];
            const active = size === selectedSize;
            return (
              <button
                key={size}
                type="button"
                className={cn("icon-size-btn", active && "is-active")}
                aria-pressed={active}
                onClick={() => setSelectedSize(size)}
              >
                <span className="icon-size-preview">
                  <FolderIcon size={44} />
                </span>
                <span className="icon-size-text">
                  <strong className="mono">{sizeMeta.label}</strong>
                  <span>{sizeMeta.usage}</span>
                </span>
                <span className="icon-size-arrow" aria-hidden>
                  <ArrowUpRight size={15} />
                </span>
              </button>
            );
          })}
          <div className="icon-sizes-note">
            <span className="mono">Why it matters</span>
            <p>
              OS handovers break when icons are exported ad hoc. Here one canonical mark resolves
              into every folder target — and every folder still traces back to Canvas.
            </p>
          </div>
        </div>
      </div>

      <article className="icon-family">
        <div className="asset-card-head">
          <span className="mono">Handover folder family / 8 destination folders</span>
          <span className="mono">512 master · 32 minimum</span>
        </div>
        <ul className="icon-family-grid">
          {demoFolderCategories.map((category) => (
            <li key={category.index}>
              <span className="icon-family-art">
                <FolderIcon size={62} />
              </span>
              <span className="icon-family-index mono">{category.index}</span>
              <span className="icon-family-label">{category.label}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
