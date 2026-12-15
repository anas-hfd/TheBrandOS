import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  Film,
  GitBranch,
  Layers,
  LockKeyhole,
  Package,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import "@/styles/pages.css";

export const metadata: Metadata = {
  title: "Engineering Architecture",
  description:
    "Inside BrandOS: a local-first Rust domain core, durable .brandos container, canonical dependency graph, bi-directional interoperability, shared 3D and vector-first compositor, and the BYO-AI orchestration blueprint.",
  alternates: { canonical: "/architecture" },
  openGraph: {
    type: "website",
    title: "BrandOS Engineering Architecture — Rust Core, Graph & BYO-AI",
    description:
      "Local-first Rust domain core, durable .brandos container, canonical dependency graph, shared 3D engine and model-agnostic AI orchestration.",
    url: "/architecture",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "BrandOS Engineering Architecture" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandOS Engineering Architecture — Rust Core, Graph & BYO-AI",
    description:
      "Local-first Rust domain core, durable .brandos container, canonical dependency graph, shared 3D engine and model-agnostic AI orchestration.",
    images: ["/og-image.png"],
  },
};

const stackLayers = [
  {
    label: "04 / Surfaces",
    title: "Seven studio projections",
    chips: ["Canvas", "Motion", "Sound", "Packaging (3D)", "Web", "Iconography", "Export"],
    tone: "surface",
  },
  {
    label: "03 / Projection",
    title: "Zustand 5 UI state",
    chips: ["Canonical references", "Zero raw media bytes", "Async batched writes"],
    tone: "projection",
  },
  {
    label: "02 / Resolution",
    title: "Domain events + graph + resolver",
    chips: ["Dependency graph", "Asset resolver", "brandos:// protocol"],
    tone: "domain",
  },
  {
    label: "01 / Core",
    title: "Rust crates + durable .brandos container",
    chips: ["brandos-core", "brandos-project", "Source of truth"],
    tone: "core",
  },
];

const interopSteps = [
  { index: "01", title: "Export", copy: "A canonical entity leaves BrandOS in an external tool's format." },
  { index: "02", title: "Modify outside", copy: "Edit in the tool the team already uses — no lock-in." },
  { index: "03", title: "Re-import", copy: "The changed asset comes back into the Brand Universe." },
  { index: "04", title: "Detect revision", copy: "The core compares provenance and flags a source revision." },
  { index: "05", title: "Invalidate downstream", copy: "Dependents are marked stale through the graph — not silently wrong." },
];

const aiSources = [
  "Canonical tokens & rules",
  "Dependency graph + provenance",
  "Editable vectorized geometry",
  "Voice identity + consent metadata",
];

const aiAgents = [
  { name: "BYO-AI Providers", copy: "Claude, ChatGPT, Gemini/Flow/Veo & specialist models" },
  { name: "Canvas (AI→Vector)", copy: "Vectorize AI logos into editable geometry" },
  { name: "Motion", copy: "Timing, choreography & video model passes" },
  { name: "Sound", copy: "Score, SFX & Voice-to-Web-Agent continuity" },
  { name: "Web & Webapps", copy: "Brand-locked sites, webapps & dashboards" },
  { name: "Batch Handover", copy: "Multi-format export into native OS folders" },
];

export default function ArchitecturePage() {
  return (
    <div className="page architecture-page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div className="page-hero-copy">
            <p className="hero-pill">
              <span className="dot dot--violet" aria-hidden />
              Engineering deep dive · for technical reviewers
            </p>
            <h1>
              The operating system <span className="title-em">underneath the brand.</span>
            </h1>
            <p className="page-lead">
              BrandOS is not a web canvas wrapped in a desktop shell. A Rust domain core owns
              durable state, React renders a thin projection, and every studio resolves canonical
              entities through one dependency graph.
            </p>
            <div className="page-hero-meta mono">
              <span>Rust + Tauri + React</span>
              <span>Durable .brandos container</span>
              <span>brandos:// asset protocol</span>
              <span>Shared 3D engine</span>
            </div>
          </div>

          <aside className="layer-stack" aria-label="BrandOS architecture layers">
            {stackLayers.map((layer, index) => (
              <div key={layer.label} className="layer-stack-item">
                <div className={`layer-card layer-card--${layer.tone}`}>
                  <span className="mono layer-label">{layer.label}</span>
                  <strong>{layer.title}</strong>
                  <div className="layer-chips">
                    {layer.chips.map((chip) => (
                      <span key={chip} className="mono">
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
                {index < stackLayers.length - 1 ? (
                  <ArrowDown size={15} className="layer-arrow" aria-hidden />
                ) : null}
              </div>
            ))}
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container deep-grid">
          <div className="deep-copy">
            <p className="section-kicker">
              <span className="section-index">01</span>
              <span className="eyebrow">Local-first is the architecture</span>
            </p>
            <h2 className="deep-title">
              Not a sync setting. <span className="title-em">The starting point.</span>
            </h2>
            <p className="copy">
              Two Rust domain crates — <code>brandos-core</code> and{" "}
              <code>brandos-project</code> — own durable state, deterministic micrometre geometry,
              canonical asset resolution and async batched saves.
            </p>
            <p className="copy">
              The project lives in a durable <code>.brandos</code> container on disk. Raw media
              bytes stay out of UI state: the React layer works with canonical references that
              the Rust core can resolve, validate and commit without shipping megabytes across
              the boundary on every edit.
            </p>
            <ul className="deep-points">
              <li>
                <CheckCircle2 size={16} aria-hidden />
                Async batched saves keep authoring fast without losing durability.
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden />
                Deterministic geometry lives in the domain core, not in UI components.
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden />
                Project state survives reloads, exports and external round-trips.
              </li>
            </ul>
          </div>

          <aside className="container-model" aria-label="Conceptual .brandos container model">
            <div className="container-model-head">
              <span className="mono">.brandos / conceptual container model</span>
              <span className="mono">Durable · local</span>
            </div>
            <div className="container-file">
              <div className="container-row container-row--root">
                <span className="mono">vela.brandos</span>
                <span className="mono">project container</span>
              </div>
              <div className="container-row">
                <span className="mono">manifest</span>
                <span>Project identity, schema version and studio configuration</span>
              </div>
              <div className="container-row">
                <span className="mono">entities/</span>
                <span>Canonical brand entities, tokens and studio objects</span>
              </div>
              <div className="container-row">
                <span className="mono">graph</span>
                <span>Dependency edges, provenance references and validation state</span>
              </div>
              <div className="container-row">
                <span className="mono">media/</span>
                <span>Resolved media references — raw bytes outside UI state</span>
              </div>
              <div className="container-row">
                <span className="mono">revisions</span>
                <span>Version history and batched save records</span>
              </div>
            </div>
            <p className="container-model-note">
              A conceptual view of how the durable container is organized. It is not a byte-level
              specification.
            </p>
          </aside>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="deep-head">
            <div>
              <p className="section-kicker">
                <span className="section-index">02</span>
                <span className="eyebrow">Canonical asset resolution</span>
              </p>
              <h2 className="deep-title">
                One asset. <span className="title-em">One truth. Every derivative.</span>
              </h2>
            </div>
            <p className="copy">
              A derivative is never an orphan file. It resolves through the hardened{" "}
              <code>brandos://</code> protocol back to a canonical entity, and the graph records
              the relationship. Export projects canonical entities — it never becomes a second
              source of truth.
            </p>
          </div>

          <div className="resolution-diagram" aria-label="Canonical asset resolution schematic">
            <div className="resolution-source">
              <span className="mono">Author once</span>
              <strong>Canvas / Vector master</strong>
              <span>Bezier geometry · gradients · typography · artboards</span>
            </div>
            <ArrowRight size={20} className="resolution-arrow" aria-hidden />
            <div className="resolution-core">
              <span className="mono">Canonical entity</span>
              <strong>Vela Symbol</strong>
              <code>brandos://resolve/vela-symbol</code>
              <span>Content-resolved · provenance tracked</span>
            </div>
            <ArrowRight size={20} className="resolution-arrow" aria-hidden />
            <div className="resolution-consumers">
              <span className="mono">Resolved by</span>
              <div>
                <span>Motion layers</span>
                <span>Branded folders</span>
                <span>Packaging artwork</span>
                <span>Web hero</span>
              </div>
            </div>
          </div>

          <div className="capability-grid">
            <article className="capability-card">
              <span className="mono capability-index">A</span>
              <h3>Shared 3D engine</h3>
              <p>
                Packaging and Motion consume one reusable 3D capability instead of embedding
                separate renderers. Structural dielines, folds and representation spaces share
                infrastructure.
              </p>
              <div className="capability-consumers mono">
                <span>Packaging</span>
                <span>Motion</span>
                <span className="capability-hub">one engine</span>
              </div>
            </article>
            <article className="capability-card">
              <span className="mono capability-index">B</span>
              <h3>Shared temporal playhead</h3>
              <p>
                Motion Studio and Sound Studio share the exact same timebase and playhead. A
                sonic cue and a visual beat are positions on one timeline, not two files hoping
                to line up.
              </p>
              <div className="capability-consumers mono">
                <span>Motion</span>
                <span>Sound</span>
                <span className="capability-hub">one timebase</span>
              </div>
            </article>
            <article className="capability-card">
              <span className="mono capability-index">C</span>
              <h3>Canonical export</h3>
              <p>
                Universal Export &amp; Handover reads canonical entities from across every
                studio, validates their provenance and packages the result. It never maintains a
                separate copy of the truth.
              </p>
              <div className="capability-consumers mono">
                <span>7 studios</span>
                <span>Graph</span>
                <span className="capability-hub">one handover</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="deep-head">
            <div>
              <p className="section-kicker">
                <span className="section-index">03</span>
                <span className="eyebrow">Bi-directional interoperability</span>
              </p>
              <h2 className="deep-title">
                Works with the tools you use.{" "}
                <span className="title-em">Does not lose the thread.</span>
              </h2>
            </div>
            <p className="copy">
              Interoperability is designed as a loop, not a one-way export. Assets can leave
              BrandOS, be edited in external tools, and return with their provenance intact —
              with stale downstream derivatives flagged instead of silently wrong.
            </p>
          </div>

          <ol className="interop-flow">
            {interopSteps.map((step, index) => (
              <li key={step.index} className="interop-step">
                <div className="interop-step-top mono">
                  <span>{step.index}</span>
                  {index === 3 ? <RefreshCw size={15} aria-hidden /> : null}
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
                {index < interopSteps.length - 1 ? (
                  <ArrowRight size={17} className="interop-arrow" aria-hidden />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="deep-grid">
            <div className="deep-copy">
              <p className="section-kicker">
                <span className="section-index">04</span>
                <span className="eyebrow">Vector-first hybrid compositor</span>
              </p>
              <h2 className="deep-title">
                Motion that starts as vectors{" "}
                <span className="title-em">and stays editable.</span>
              </h2>
              <p className="copy">
                Motion Studio is a vector-first hybrid compositor arranged as a five-region IDE.
                Import a Canvas artboard as one coherent vector source or as separate editable
                layers, animate independently across 2D, 2.5D and 3D representation spaces, and
                export directly to GIF, PNG sequences or video.
              </p>
              <ul className="deep-points">
                <li>
                  <CheckCircle2 size={16} aria-hidden />
                  Whole Artboard or Separate Layers import from Canvas.
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden />
                  Independent layer animation with persistent reload.
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden />
                  Sound Studio shares the playhead for scoring against visual beats.
                </li>
              </ul>
            </div>

            <div className="ide-blueprint" aria-label="Five-region Motion Studio schematic">
              <div className="ide-region ide-toolbar">
                <span className="mono">01 / Toolbar</span>
                <div className="ide-dots" aria-hidden>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="ide-region ide-layers">
                <span className="mono">02 / Layers</span>
                {["Symbol", "Wordmark", "Tagline", "Accent"].map((layer, index) => (
                  <div key={layer} className={index === 0 ? "ide-layer is-active" : "ide-layer"}>
                    <i aria-hidden />
                    <span>{layer}</span>
                  </div>
                ))}
              </div>
              <div className="ide-region ide-stage">
                <span className="mono">03 / Stage</span>
                <div className="ide-stage-art" aria-hidden>
                  <span className="ide-stage-dot" />
                  <span className="ide-stage-v" />
                </div>
                <span className="ide-timecode mono">00:02.14 · 2.5D</span>
              </div>
              <div className="ide-region ide-inspector">
                <span className="mono">04 / Inspector</span>
                <div className="ide-prop">
                  <span>Scale</span>
                  <i style={{ width: "72%" }} />
                </div>
                <div className="ide-prop">
                  <span>Opacity</span>
                  <i style={{ width: "54%" }} />
                </div>
                <div className="ide-prop">
                  <span>Depth</span>
                  <i style={{ width: "36%" }} />
                </div>
              </div>
              <div className="ide-region ide-timeline">
                <span className="mono">05 / Timeline · shared 4.8 s timebase</span>
                <div className="ide-track" aria-hidden>
                  <i style={{ width: "34%" }} />
                </div>
                <div className="ide-track ide-track--b" aria-hidden>
                  <i style={{ width: "58%" }} />
                </div>
                <div className="ide-track ide-track--c" aria-hidden>
                  <i style={{ width: "78%" }} />
                </div>
                <span className="ide-playhead" aria-hidden />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="ai-blueprint">
            <div className="ai-blueprint-head">
              <div>
                <p className="section-kicker">
                  <span className="section-index">05</span>
                  <span className="eyebrow">AI orchestration blueprint</span>
                </p>
                <h2 className="deep-title">
                  Brand-governed AI, <span className="title-em title-em--amber">by construction.</span>
                </h2>
              </div>
              <span className="status-pill status-pill--amber">
                <span className="dot" aria-hidden />
                Roadmap · Pre-Alpha Architecture
              </span>
            </div>

            <p className="ai-blueprint-lead">
              This is the architecture BrandOS is being built toward — not functionality shipping
              in the current Pre-Alpha Prototype. BrandOS is model-agnostic (BYO-AI): connect
              Claude, ChatGPT, Google Gemini/Flow/Veo, or specialized image, video and voice
              models per job. AI-generated logos vectorize directly into editable BrandOS geometry,
              never trapped as flat rasters.
            </p>

            <div className="ai-blueprint-flow">
              <div className="ai-blueprint-col">
                <span className="mono ai-blueprint-label">Context it can read</span>
                <ul>
                  {aiSources.map((source) => (
                    <li key={source}>
                      <Boxes size={14} aria-hidden />
                      {source}
                    </li>
                  ))}
                </ul>
              </div>
              <ArrowRight size={20} className="ai-blueprint-arrow" aria-hidden />
              <div className="ai-orchestrator">
                <span className="mono ai-blueprint-label">Orchestrator</span>
                <strong>BrandOS Intelligence</strong>
                <p>
                  Plans and coordinates work against canonical brand context. Every proposed
                  change resolves to an editable entity or a reviewable action.
                </p>
                <div className="ai-guardrails">
                  <span className="mono">
                    <ShieldCheck size={13} aria-hidden />
                    Guardrails
                  </span>
                  <ul>
                    <li>Source-truth edits, never detached outputs</li>
                    <li>Human approval before commit</li>
                    <li>Provenance attached to generated assets</li>
                    <li>Explicit consent &amp; rights for voice</li>
                  </ul>
                </div>
              </div>
              <ArrowRight size={20} className="ai-blueprint-arrow" aria-hidden />
              <div className="ai-blueprint-col">
                <span className="mono ai-blueprint-label">Studio-native agents</span>
                <ul className="ai-agents-list">
                  {aiAgents.map((agent) => (
                    <li key={agent.name}>
                      <strong>{agent.name}</strong>
                      <span>{agent.copy}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="deep-head">
            <div>
              <p className="section-kicker">
                <span className="section-index">06</span>
                <span className="eyebrow">Security posture</span>
              </p>
              <h2 className="deep-title">
                Local-first ownership.{" "}
                <span className="title-em">Fewer moving parts.</span>
              </h2>
            </div>
            <p className="copy">
              Security here means narrow trust boundaries and explicit resolution — from the asset
              protocol inside the desktop core to the headers on this website.
            </p>
          </div>

          <div className="security-grid">
            <article className="security-card">
              <span className="security-icon" aria-hidden>
                <LockKeyhole size={19} />
              </span>
              <h3>Hardened brandos:// protocol</h3>
              <p>
                Asset resolution goes through the security-hardened <code>brandos://</code>{" "}
                protocol. Studio surfaces request resolved references instead of arbitrary file
                paths.
              </p>
            </article>
            <article className="security-card">
              <span className="security-icon" aria-hidden>
                <Layers size={19} />
              </span>
              <h3>Raw media out of UI state</h3>
              <p>
                Large binary payloads stay behind the Rust boundary. UI state carries references,
                which shrinks the surface and keeps rendering predictable.
              </p>
            </article>
            <article className="security-card">
              <span className="security-icon" aria-hidden>
                <GitBranch size={19} />
              </span>
              <h3>Traceable export paths</h3>
              <p>
                Export and the concept demo asset routes are allowlisted. Nothing resolves from
                user-supplied filesystem paths, and every derivative keeps its provenance.
              </p>
            </article>
            <article className="security-card">
              <span className="security-icon" aria-hidden>
                <Film size={19} />
              </span>
              <h3>Zero third-party scripts on this site</h3>
              <p>
                theBrandOS.tech ships no ad tech, trackers or third-party scripts. Scripts are
                nonce-protected; APIs are origin-checked, validated and rate-limited.
              </p>
            </article>
            <article className="security-card">
              <span className="security-icon" aria-hidden>
                <Package size={19} />
              </span>
              <h3>Artifact integrity</h3>
              <p>
                Release files are streamed from an allowlisted manifest. SHA-256 hashes are
                computed from the published bytes and shown before download.
              </p>
            </article>
            <article className="security-card">
              <span className="security-icon" aria-hidden>
                <ShieldCheck size={19} />
              </span>
              <h3>Read the site security notes</h3>
              <p>
                Full details of the web controls and responsible disclosure process are on the{" "}
                <Link href="/security" className="text-link text-link--sm">
                  security page
                  <ArrowUpRight size={14} aria-hidden />
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section final-strip">
        <div className="container final-strip-inner">
          <div>
            <span className="eyebrow">See the architecture produce something real</span>
            <h2>
              Inspect the output, <span className="title-em">then run the build.</span>
            </h2>
          </div>
          <div className="final-strip-actions">
            <Link href="/demo" className="btn btn--primary btn--lg">
              Open concept demo
              <ArrowUpRight size={17} aria-hidden />
            </Link>
            <Link href="/download" className="btn btn--outline btn--lg">
              Download Windows Pre-Alpha
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
