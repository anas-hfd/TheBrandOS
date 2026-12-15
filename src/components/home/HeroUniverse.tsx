"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { BrandMark } from "@/components/site/BrandMark";
import { studioIcons } from "@/components/ui/studio-icons";
import { studioById, type StudioId } from "@/content/studios";
import { cn } from "@/lib/utils";

type OrbitId = Exclude<StudioId, "universe">;

const ORBIT_ORDER: OrbitId[] = [
  "canvas",
  "motion",
  "packaging",
  "web",
  "iconography",
  "sound",
  "export",
];

const NODE_POSITIONS: Record<OrbitId, { x: number; y: number }> = {
  canvas: { x: 36, y: 10 },
  motion: { x: 73, y: 17 },
  packaging: { x: 83, y: 47 },
  web: { x: 73, y: 81 },
  iconography: { x: 43, y: 89 },
  sound: { x: 15, y: 71 },
  export: { x: 16, y: 31 },
};

export function HeroUniverse() {
  const [activeId, setActiveId] = useState<StudioId>("universe");
  const active = studioById(activeId);
  const ActiveIcon = studioIcons[activeId];

  return (
    <div className="universe-map" aria-label="Interactive Brand Universe system map">
      <div className="universe-map-top mono">
        <span className="universe-map-title">
          <span className="dot dot--emerald" aria-hidden />
          Brand Universe · live graph
        </span>
        <span className="universe-map-hint">Select a studio</span>
      </div>

      <div className="universe-canvas">
        <svg
          className="universe-links"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          {ORBIT_ORDER.map((id) => {
            const pos = NODE_POSITIONS[id];
            const isActive = activeId === "universe" || activeId === id;
            return (
              <g key={id}>
                <line
                  x1="50"
                  y1="50"
                  x2={pos.x}
                  y2={pos.y}
                  className={cn("universe-line", isActive && "is-active")}
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  x1="50"
                  y1="50"
                  x2={pos.x}
                  y2={pos.y}
                  className={cn("universe-line-flow", isActive && "is-active")}
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            );
          })}
        </svg>

        <span className="universe-tick universe-tick--tl mono" aria-hidden>
          N 00.01
        </span>
        <span className="universe-tick universe-tick--br mono" aria-hidden>
          LOCAL / .BRANDOS
        </span>

        <button
          type="button"
          className={cn("universe-core", activeId === "universe" && "is-active")}
          onClick={() => setActiveId("universe")}
          aria-pressed={activeId === "universe"}
          aria-label="Show Brand Universe core"
        >
          <span className="universe-core-ring" aria-hidden />
          <BrandMark size={28} />
          <span className="universe-core-label mono">Brand Universe</span>
          <span className="universe-core-sub">Canonical truth</span>
        </button>

        {ORBIT_ORDER.map((id) => {
          const studio = studioById(id);
          const Icon = studioIcons[id];
          const pos = NODE_POSITIONS[id];
          const isActive = activeId === id;
          return (
            <button
              key={id}
              type="button"
              className={cn("universe-node", isActive && "is-active")}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              onClick={() => setActiveId(id)}
              aria-pressed={isActive}
            >
              <span className="universe-node-icon" aria-hidden>
                <Icon size={15} strokeWidth={1.7} />
              </span>
              <span className="universe-node-text">
                <span className="universe-node-index mono">{studio.index}</span>
                <span className="universe-node-label">{studio.shortName}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="universe-inspector" aria-live="polite">
        <div className="universe-inspector-head" key={active.id}>
          <div className="universe-inspector-meta mono">
            <span>
              {active.index} / {active.tag}
            </span>
            <span className="universe-inspector-status">
              <span className="dot dot--emerald" aria-hidden />
              {active.statusLabel}
            </span>
          </div>
          <div className="universe-inspector-title">
            <ActiveIcon size={18} strokeWidth={1.7} aria-hidden />
            <h3>{active.name}</h3>
          </div>
          <p>{active.summary}</p>
          <div className="universe-inspector-foot">
            <span className="mono">{active.feeds}</span>
            <Link href="/demo" className="text-link text-link--sm">
              {activeId === "universe" ? "Open concept demo" : "See it in the concept demo"}
              <ArrowUpRight size={14} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
