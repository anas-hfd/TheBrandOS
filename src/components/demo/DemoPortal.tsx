"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import type { DemoGraphPayload } from "@/lib/demo-graph";
import { cn, formatVersionLabel } from "@/lib/utils";

import { DemoAssets } from "./DemoAssets";
import { DemoGraph } from "./DemoGraph";
import { DemoHandover } from "./DemoHandover";
import { DemoIconography } from "./DemoIconography";
import { DemoMotionSound } from "./DemoMotionSound";
import { DemoOverview } from "./DemoOverview";
import { DEMO_TABS, type DemoTab } from "./types";
import { VelaMark } from "./VelaMark";

interface DemoPortalProps {
  initialGraph: DemoGraphPayload;
  version: string;
}

export function DemoPortal({ initialGraph, version }: DemoPortalProps) {
  const [activeTab, setActiveTab] = useState<DemoTab>("overview");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const portalRef = useRef<HTMLDivElement>(null);

  const selectTab = (tab: DemoTab, scrollToPortal = false) => {
    setActiveTab(tab);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    tabRefs.current[tab]?.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: reduceMotion ? "auto" : "smooth",
    });
    if (!scrollToPortal) return;
    window.requestAnimationFrame(() => {
      portalRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % DEMO_TABS.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + DEMO_TABS.length) % DEMO_TABS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = DEMO_TABS.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = DEMO_TABS[nextIndex];
    if (!nextTab) return;
    setActiveTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  let panel: ReactNode;
  switch (activeTab) {
    case "assets":
      panel = <DemoAssets graph={initialGraph} />;
      break;
    case "motion":
      panel = <DemoMotionSound />;
      break;
    case "icons":
      panel = <DemoIconography />;
      break;
    case "graph":
      panel = <DemoGraph graph={initialGraph} />;
      break;
    case "handover":
      panel = <DemoHandover graph={initialGraph} onNavigate={(tab) => selectTab(tab, true)} />;
      break;
    case "overview":
    default:
      panel = <DemoOverview graph={initialGraph} onNavigate={(tab) => selectTab(tab, true)} />;
      break;
  }

  return (
    <div className="demo-portal" ref={portalRef}>
      <div className="portal-bar">
        <div className="portal-bar-brand">
          <VelaMark size={26} tone="ink" />
          <span className="portal-brand-word">vela</span>
          <span className="portal-bar-divider" aria-hidden />
          <span className="portal-bar-label mono">Brand handover 1.0</span>
        </div>
        <div className="portal-bar-meta">
          <span className="portal-sample-chip mono">
            <span className="dot dot--signal" aria-hidden />
            Sample export · interactive
          </span>
          <a
            href="/api/demo/assets/manifest"
            className="portal-bar-download"
            download
            aria-label="Download the handover manifest JSON"
          >
            <Download size={14} aria-hidden />
            <span className="mono">Manifest</span>
          </a>
        </div>
      </div>

      <div className="portal-tabs-wrap">
        <div className="portal-tabs" role="tablist" aria-label="Handover portal sections">
          {DEMO_TABS.map((tab, index) => {
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                id={`demo-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`demo-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                className={cn("portal-tab", selected && "is-active")}
                onClick={() => selectTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span className="portal-tab-index mono">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="portal-body">
        <div
          key={activeTab}
          id={`demo-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`demo-tab-${activeTab}`}
          tabIndex={0}
          className="demo-panel"
        >
          {panel}
        </div>
      </div>

      <div className="portal-footer">
        <div className="portal-footer-brand">
          <VelaMark size={22} tone="ink" />
          <span className="portal-footer-word">vela</span>
          <span className="mono portal-footer-x">×</span>
          <span className="mono">BrandOS {formatVersionLabel(version)}</span>
        </div>
        <p>
          Sample brand &amp; browser-native handover. Recreated from BrandOS&apos;s HTML Client
          Delivery Portal output.{" "}
          <Link href="/download" className="portal-text-btn">
            Get the Windows Pre-Alpha
          </Link>
        </p>
      </div>
    </div>
  );
}
