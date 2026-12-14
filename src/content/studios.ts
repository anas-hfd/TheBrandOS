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
    statusLabel: "Live in Alpha",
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
    statusLabel: "Live in Alpha",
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
    statusLabel: "Live in Alpha",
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
    statusLabel: "Live in Alpha",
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
    statusLabel: "Live in Alpha",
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
    statusLabel: "Live in Alpha",
    tone: "live",
    summary:
      "Transforms Brand Universe tokens, logos and creative assets directly into brand-consistent web experiences, with live responsive previews and a direct path to the integrated website agent architecture.",
    highlights: [
      "Brand-token-driven layouts and components",
      "Logos and assets resolved from the Brand Universe",
      "Live responsive previews across breakpoints",
    ],
    feeds: "Feeds Handover · Future voice agents",
  },
  {
    id: "iconography",
    index: "06",
    name: "Brand Iconography & Folders",
    shortName: "Iconography",
    tag: "Signature feature",
    statusLabel: "Live in Alpha",
    tone: "live",
    summary:
      "A dedicated iconography workspace that turns Canvas brand marks and palettes into a cohesive family of custom OS-ready branded handover folders, previewed live at 512, 256, 128 and 32 pixels.",
    highlights: [
      "512 / 256 / 128 / 32 px OS-ready outputs",
      "Marks and palettes resolved from canonical source",
      "A branded folder system for client handovers",
    ],
    feeds: "Feeds Handover",
  },
  {
    id: "export",
    index: "07",
    name: "Universal Export & Handover",
    shortName: "Handover",
    tag: "Client delivery",
    statusLabel: "Live in Alpha",
    tone: "live",
    summary:
      "Far beyond “Save As.” Packages selected deliverables from every studio into a structured directory hierarchy with provenance manifests and a polished HTML Client Delivery Portal.",
    highlights: [
      "Structured client-ready directory hierarchy",
      "Provenance manifests for every deliverable",
      "Exported HTML Client Delivery Portal",
    ],
    feeds: "The final mile of the Brand Universe",
  },
];

export const studioById = (id: StudioId): Studio => {
  const found = studios.find((studio) => studio.id === id);
  if (!found) throw new Error(`Unknown studio: ${id}`);
  return found;
};
