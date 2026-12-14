export interface ChangelogEntry {
  milestone: string;
  title: string;
  tag: string | null;
  summary: string;
  details: string[];
  stage: "shipped" | "active";
  /** Add YYYY-MM-DD and commitUrl when syncing docs/BRANDOS_DEVELOPMENT_STATE.md. */
  date?: string;
  commitUrl?: string;
}

export const changelogEntries: ChangelogEntry[] = [
  {
    milestone: "01",
    title: "Canonical Asset Resolution",
    tag: null,
    stage: "shipped",
    summary:
      "Gave the core a single answer to “what is this asset, and where did it come from?” before any studio could build on top of it.",
    details: [
      "Canonical asset entities replace ad-hoc file paths across the project.",
      "Derivatives carry a resolvable reference back to their source.",
      "Established the provenance model the dependency graph is built on.",
    ],
  },
  {
    milestone: "02",
    title: "Brand Universe",
    tag: null,
    stage: "shipped",
    summary:
      "Turned the asset store into a connected brand model: identity, tokens, relationships and versioned state in one place.",
    details: [
      "Brand identity and design tokens became first-class project entities.",
      "The dependency graph became the common reference point for every studio.",
      "Project state moved behind the Rust domain layer with a thin UI projection.",
    ],
  },
  {
    milestone: "03",
    title: "Packaging v1: Parametric Dielines & Shared 3D",
    tag: "brandos-packaging-v1",
    stage: "shipped",
    summary:
      "Shipped the first structural packaging workflow on BrandOS's shared 3D engine, from deterministic dielines to live visualization.",
    details: [
      "Deterministic micrometre dielines and fold geometry.",
      "Real-time 2D, 2.5D and 3D visualization inside the packaging workspace.",
      "3D became a reusable capability rather than a standalone silo.",
    ],
  },
  {
    milestone: "04",
    title: "Universal Motion Source",
    tag: "brandos-universal-motion-source-v1",
    stage: "shipped",
    summary:
      "Made Canvas the universal visual source for motion: one artboard in, coherent vector layers out.",
    details: [
      "Canvas artboards can be consumed as one coherent vector source.",
      "Artwork stays editable instead of being flattened into a raster image.",
      "Laid the groundwork for separate-layer animation across representation spaces.",
    ],
  },
  {
    milestone: "05",
    title: "Hybrid Motion Compositor",
    tag: "brandos-motion-hybrid-compositor-v1",
    stage: "shipped",
    summary:
      "Shipped the vector-first compositor and its 5-region IDE, unifying 2D, 2.5D and 3D layer spaces in one timeline.",
    details: [
      "Five-region compositor workspace with layers, stage, inspector and timeline.",
      "Hybrid vector-first rendering across 2D, 2.5D and 3D representation spaces.",
      "Direct export paths to GIF, PNG sequences and video.",
    ],
  },
  {
    milestone: "06",
    title: "Motion Studio V2: Separate-Layers Pipeline",
    tag: "brandos-motion-studio-v2-shell-import-verified",
    stage: "shipped",
    summary:
      "Verified the workflow that makes motion genuinely editable: import Canvas artboards as separate layers, animate them independently and reload without losing state.",
    details: [
      "Whole Artboard and Separate Layers import modes.",
      "Independent layer animation with persistent reload.",
      "Completed the primary Canvas → Motion pipeline in the Windows Pre-Alpha Prototype.",
    ],
  },
  {
    milestone: "07",
    title: "Sound Sync",
    tag: null,
    stage: "shipped",
    summary:
      "Brought scoring inside the same temporal system as animation: one timebase, one playhead, live Motion preview beside the audio timeline.",
    details: [
      "Sound Studio auto-initializes inside the project workspace.",
      "Motion and Sound share one playhead and timebase.",
      "Live synchronized Motion video playback while editing audio.",
    ],
  },
  {
    milestone: "08",
    title: "Universal Handover",
    tag: null,
    stage: "shipped",
    summary:
      "Closed the final mile: unified Brand Iconography and batch export into one delivery pipeline — native branded OS folders, multi-format/multi-dimension exports, provenance manifests and the HTML Client Delivery Portal.",
    details: [
      "512 / 256 / 128 / 32 px native branded OS folder system + business file architecture.",
      "Batch export for Vectors, Images, Videos, GIFs and Audio across custom dimensions.",
      "Exported HTML Client Delivery Portal — recreated live at theBrandOS.tech/demo.",
    ],
  },
  {
    milestone: "09",
    title: "Cross-Studio Fidelity & Graph Hardening",
    tag: null,
    stage: "active",
    summary:
      "The current active sprint: tighter cross-studio fidelity, broader packaging coverage and zero-error handover validation.",
    details: [
      "Canonical SVG and gradient rasterizer shared across 3D and Web.",
      "Expanded Packaging archetypes and a precision keyframe curve editor.",
      "Stronger graph validation before any handover is exported.",
    ],
  },
];
