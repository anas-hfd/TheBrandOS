export type StudioId =
  | "universe"
  | "canvas"
  | "motion"
  | "sound"
  | "packaging"
  | "web"
  | "iconography"
  | "export";

export type StudioTone = "core" | "live";

export interface Studio {
  id: StudioId;
  index: string;
  name: string;
  shortName: string;
  tag: string;
  statusLabel: string;
  tone: StudioTone;
  summary: string;
  highlights: string[];
  feeds: string;
}

export const studios: Studio[] = [
  {
    id: "universe",
    index: "00",
    name: "Brand Universe, Assets & Dependency Graph",
    shortName: "Brand Universe",
    tag: "Core engine",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "core",
    summary:
      "The canonical foundation of every project. Brand identity, design tokens, managed asset resolution, version history and a live dependency graph track every relationship from source artwork to final deliverable.",
    highlights: [
      "Canonical identity, tokens and managed assets",
      "Provenance from source artwork to deliverable",
      "One graph shared by every downstream studio",
    ],
    feeds: "Everything starts here.",
  },
  {
    id: "canvas",
    index: "01",
    name: "Canvas Studio",
    shortName: "Canvas",
    tag: "Vector authoring",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    summary:
      "Fast, local-first 2D vector creation with Bezier paths, radial and linear gradients, typography controls, artboards and async batched saves. The authoritative visual source for every downstream studio.",
    highlights: [
      "Bezier paths, gradients and typography controls",
      "Artboards built for downstream reuse",
      "Async batched saves through the Rust core",
    ],
    feeds: "Feeds Motion · Packaging · Web · Iconography",
  },
  {
    id: "motion",
    index: "02",
    name: "Motion Studio",
    shortName: "Motion",
    tag: "Temporal compositor",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    summary:
      "A vector-first hybrid compositor in a five-region IDE. Bring Canvas artboards in whole or as separate editable layers, animate in 2D, 2.5D and 3D spaces, and export directly to GIF, PNG sequences or video.",
    highlights: [
      "Whole Artboard or editable Separate Layers import",
      "2D, 2.5D and 3D layer representation spaces",
      "5-region IDE with export to GIF, PNG sequence or video",
    ],
    feeds: "Feeds Sound sync · Web · Handover",
  },
  {
    id: "sound",
    index: "03",
    name: "Sound Studio",
    shortName: "Sound",
    tag: "Sonic identity",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    summary:
      "A multitrack audio workspace sharing the exact same timebase and playhead as Motion Studio, with live synchronized Motion video preview. Score the animation, manage sonic assets and align audio cues to visual beats.",
    highlights: [
      "Multitrack timeline on Motion's timebase",
      "Live synchronized Motion video preview",
      "Sonic brand assets aligned to visual beats",
    ],
    feeds: "Scores Motion · Future voice continuity",
  },
  {
    id: "packaging",
    index: "04",
    name: "Mockups & Packaging Studio",
    shortName: "Packaging",
    tag: "Shared 3D engine",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    summary:
      "One workspace for structural packaging — deterministic micrometre dielines and folds — and real-time 2D, 2.5D and 3D visualization, powered by BrandOS's shared 3D engine instead of a siloed 3D app.",
    highlights: [
      "Deterministic micrometre dielines and folds",
      "Parametric structures with real-time 3D preview",
      "Consumes the same shared 3D engine as Motion",
    ],
    feeds: "Consumes Canvas + tokens · Feeds Handover",
  },
  {
    id: "web",
    index: "05",
    name: "Web Studio",
    shortName: "Web",
    tag: "Brand deployment",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    summary:
      "Transforms Brand Universe tokens, logos and creative assets directly into brand-consistent websites, webapps and dashboards, with live responsive previews and a path to embedded brand agents.",
    highlights: [
      "Brand-token-driven websites, webapps and dashboards",
      "Logos and assets resolved from the Brand Universe",
      "Live responsive previews across breakpoints",
    ],
    feeds: "Feeds Handover · Future voice agents",
  },
  {
    id: "iconography",
    index: "06",
    name: "Brand Iconography & Native Branded Folder System",
    shortName: "Iconography",
    tag: "Signature pipeline",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    summary:
      "Customize your brand's folder styling once — colors, gradients, logos and category badges — and turn Canvas marks into OS-ready branded folders (512–32 px) plus the complete business file architecture across operations, documents, contracts, finance, marketing and internal archives.",
    highlights: [
      "Style once: colors, gradients, logos and category badges (512–32 px)",
      "Complete business folder tree: operations, contracts, finance, marketing & archives",
      "Connected directly to Export so deliverables land inside branded folders",
    ],
    feeds: "Unified with Universal Export & Handover",
  },
  {
    id: "export",
    index: "07",
    name: "Universal Export, Batch Media & Handover",
    shortName: "Handover",
    tag: "Batch & delivery",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    summary:
      "Connected directly with Brand Iconography as one seamless delivery pipeline. Run one unified batch export for Vectors (SVG/PDF), Images (PNG/JPEG/WebP), Videos (MP4/WebM), GIFs and Audio in every format and custom dimension — and every file lands inside its dedicated branded OS folder with provenance manifests and an HTML Client Delivery Portal.",
    highlights: [
      "Batch multi-format, multi-dimension media export in one unified run",
      "Vectors (SVG/PDF), Images (PNG/JPEG/WebP), Videos (MP4/WebM), GIFs & Audio",
      "Auto-routed into native branded OS folders + HTML Client Delivery Portal",
    ],
    feeds: "The final mile of the Brand Universe",
  },
];

export const studioById = (id: StudioId): Studio => {
  const found = studios.find((studio) => studio.id === id);
  if (!found) throw new Error(`Unknown studio: ${id}`);
  return found;
};
