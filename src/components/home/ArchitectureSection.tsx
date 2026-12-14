import { ArrowDown, ArrowUpRight, Boxes, Cpu, GitBranch, Layers } from "lucide-react";
import Link from "next/link";

import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  {
    index: "01",
    title: "Rust core + Tauri native desktop",
    meta: "brandos-core · brandos-project",
    icon: Cpu,
    copy: "High-performance Rust domain crates own durable state, deterministic micrometre geometry, canonical asset resolution and async batched saves. Raw media bytes stay completely out of UI state.",
    points: ["Durable .brandos project state", "Deterministic geometry in the core", "Async batched Canvas saves"],
  },
  {
    index: "02",
    title: "Bi-directional interoperability",
    meta: "export → edit → re-import",
    icon: GitBranch,
    copy: "Built to work with existing creative ecosystems, not trap users. Export to external tools, modify, re-import, detect source revisions and invalidate downstream derivatives through the graph.",
    points: ["Detects upstream source revisions", "Invalidates stale derivatives", "Keeps external tools in the loop"],
  },
  {
    index: "03",
    title: "Shared capabilities, zero duplication",
    meta: "one capability · many studios",
    icon: Layers,
    copy: "3D rendering is a reusable capability consumed by both Packaging and Motion. Motion and Sound share one temporal timebase. Export projects canonical entities instead of becoming a separate source of truth.",
    points: ["One shared 3D engine", "One timebase for Motion + Sound", "Export reads canonical entities"],
  },
];

const dataFlow = [
  {
    step: "01",
    label: "Canonical state",
    chips: ["Rust domain & durable .brandos project"],
    note: "Single source of truth",
    accent: true,
  },
  {
    step: "02",
    label: "Event + resolution",
    chips: ["Domain events", "Dependency graph", "Asset resolver"],
    note: "brandos:// protocol",
  },
  {
    step: "03",
    label: "Projection",
    chips: ["Zustand 5 projection layer"],
    note: "Zero raw media bytes",
  },
  {
    step: "04",
    label: "Studio surfaces",
    chips: ["Canvas", "Motion", "Sound", "Packaging (3D)", "Web", "Iconography", "Export"],
    note: "Thin, replaceable UI",
  },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="section section--architecture">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Engineering architecture"
          title={
            <>
              Built like a real operating system,{" "}
              <span className="title-em">not a thin web wrapper.</span>
            </>
          }
          lead={
            <>
              <p>
                A Rust domain core owns durable state. React renders a projection. Every studio
                reads canonical entities instead of copying files into its own silo.
              </p>
              <p>
                The result is a desktop architecture where interoperability and provenance are
                properties of the system, not features bolted on at export time.
              </p>
            </>
          }
        />

        <div className="arch-pillars">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article key={pillar.index} className="arch-pillar">
                <div className="arch-pillar-top mono">
                  <span>{pillar.index}</span>
                  <Icon size={18} strokeWidth={1.7} aria-hidden />
                </div>
                <h3>{pillar.title}</h3>
                <span className="arch-pillar-meta mono">{pillar.meta}</span>
                <p className="copy">{pillar.copy}</p>
                <ul>
                  {pillar.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="arch-flow-panel">
          <div className="arch-flow-head">
            <span className="mono">Data flow / local-first projection</span>
            <span className="arch-flow-head-tag mono">
              <Boxes size={14} aria-hidden />
              Media bytes never enter UI state
            </span>
          </div>

          <div className="arch-flow">
            {dataFlow.map((row, index) => (
              <div key={row.step} className="arch-flow-step">
                <div className="arch-flow-meta">
                  <span className="mono">{row.step}</span>
                  <span className="mono">{row.label}</span>
                </div>
                <div className={row.accent ? "arch-flow-box arch-flow-box--accent" : "arch-flow-box"}>
                  <div className="arch-flow-chips">
                    {row.chips.map((chip) => (
                      <span key={chip} className={row.accent ? "arch-chip arch-chip--accent" : "arch-chip"}>
                        {chip}
                      </span>
                    ))}
                  </div>
                  <span className="arch-flow-note mono">{row.note}</span>
                </div>
                {index < dataFlow.length - 1 ? (
                  <div className="arch-flow-arrow" aria-hidden>
                    <span />
                    <ArrowDown size={14} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="arch-flow-foot">
            <p>
              <span className="mono">Why it matters:</span> large media never crosses the IPC or
              UI boundary as raw bytes. The projection layer works with references the Rust core
              can resolve and validate.
            </p>
            <Link href="/architecture" className="btn btn--outline btn--sm">
              Read the engineering deep dive
              <ArrowUpRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
