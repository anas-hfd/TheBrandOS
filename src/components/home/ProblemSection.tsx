import { ArrowUpRight, Archive, Boxes, Check, PenTool, Workflow, X } from "lucide-react";
import Link from "next/link";

import { SectionHeading } from "@/components/ui/SectionHeading";

const legacySteps = [
  { name: "Vector tool", detail: "static export" },
  { name: "Motion app", detail: "relinked layers" },
  { name: "Audio DAW", detail: "bounced audio" },
  { name: "3D mockups", detail: "rebuilt textures" },
  { name: "Web builder", detail: "re-entered tokens" },
  { name: "Zip folder", detail: "manual handover" },
];

const connectedStudios = [
  "Canvas",
  "Motion",
  "Sound",
  "Mockups & Packaging",
  "Web",
  "Iconography",
  "Export & Handover",
];

export function ProblemSection() {
  return (
    <section id="problem" className="section section--problem">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="The fragmentation tax"
          title={
            <>
              Modern branding is shattered across <span className="title-em">seven incompatible tools.</span>
            </>
          }
          lead={
            <>
              <p>
                Launching one brand means designing vectors in one app, exporting static files
                into motion, bouncing video into a DAW, rebuilding textures in 3D tools,
                reconstructing brand tokens in a web builder — then hand-organizing client
                folders.
              </p>
              <p>
                Every export breaks semantic continuity. One upstream revision triggers hours
                of manual rework across disconnected files.
              </p>
            </>
          }
        />

        <div className="compare-grid">
          <div className="compare-panel compare-panel--legacy">
            <div className="compare-head">
              <div>
                <span className="compare-kicker mono">Before / the legacy stack</span>
                <h3>Disconnected exports</h3>
              </div>
              <span className="status-pill status-pill--danger">
                <span className="dot" aria-hidden />
                Broken chain
              </span>
            </div>

            <ol className="legacy-chain">
              {legacySteps.map((step, index) => (
                <li key={step.name}>
                  <div className="legacy-node">
                    <span className="legacy-index mono">{String(index + 1).padStart(2, "0")}</span>
                    <span className="legacy-name">{step.name}</span>
                    <span className="legacy-detail mono">{step.detail}</span>
                  </div>
                  {index < legacySteps.length - 1 ? (
                    <div className="legacy-break" aria-hidden>
                      <span className="legacy-break-line" />
                      <span className="legacy-break-x">
                        <X size={12} />
                      </span>
                      <span className="legacy-break-line" />
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>

            <div className="compare-tags">
              <span>Lost provenance</span>
              <span>Stale derivatives</span>
              <span>Rebuilt context</span>
            </div>
          </div>

          <div className="compare-panel compare-panel--brandos">
            <div className="compare-head">
              <div>
                <span className="compare-kicker mono">After / BrandOS</span>
                <h3>One linked Brand Universe</h3>
              </div>
              <span className="status-pill status-pill--live">
                <span className="dot" aria-hidden />
                Linked by default
              </span>
            </div>

            <div className="unified-diagram">
              <div className="unified-hub">
                <span className="unified-hub-dot" aria-hidden />
                <div>
                  <span className="unified-hub-title">Brand Universe</span>
                  <span className="unified-hub-sub mono">Canonical truth + dependency graph</span>
                </div>
                <span className="unified-hub-state mono">Synced</span>
              </div>

              <div className="unified-stem" aria-hidden>
                <span />
                <span />
              </div>

              <ul className="unified-nodes">
                {connectedStudios.map((studio) => (
                  <li key={studio}>
                    <span className="unified-check" aria-hidden>
                      <Check size={12} />
                    </span>
                    <span>{studio}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="compare-foot copy">
              Every derivative keeps a resolvable path back to its source. Change happens in the
              open, with provenance instead of guesswork.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const workflowSteps = [
  {
    index: "01",
    title: "Establish the brand",
    copy: "Define the identity and draw its foundational visual elements on a real artboard.",
    icon: PenTool,
  },
  {
    index: "02",
    title: "Build the foundation",
    copy: "Turn marks, typography and color into canonical tokens and managed brand assets.",
    icon: Boxes,
  },
  {
    index: "03",
    title: "Produce across studios",
    copy: "Carry the same source into packaging, motion, sound, web and iconography.",
    icon: Workflow,
  },
  {
    index: "04",
    title: "Organize and deliver",
    copy: "Package the outputs into a traceable handover with a live client portal.",
    icon: Archive,
  },
];

export function WorkflowBand() {
  return (
    <section className="workflow-band" aria-labelledby="workflow-title">
      <div className="container">
        <div className="workflow-head">
          <p className="eyebrow">From first idea to finished handover</p>
          <h2 id="workflow-title">Four moves. One unbroken thread.</h2>
          <p className="copy">
            BrandOS does not treat every output as an isolated file. It is designed around the
            relationships that connect each creative resource to the brand it belongs to.
          </p>
        </div>

        <ol className="workflow-steps">
          {workflowSteps.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.index} className="workflow-step">
                <div className="workflow-step-top mono">
                  <span>{step.index}</span>
                  <Icon size={17} strokeWidth={1.7} aria-hidden />
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            );
          })}
        </ol>

        <div className="workflow-trace">
          <div className="workflow-trace-text">
            <span className="mono workflow-trace-label">Follow one real sample</span>
            <span>
              Vela brand handover: 9 entities, 16 dependencies, 6 live downloads, zero broken
              links.
            </span>
          </div>
          <Link href="/demo" className="btn btn--outline btn--sm">
            Open the live handover portal
            <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
