export type DemoStudio =
  | "universe"
  | "canvas"
  | "motion"
  | "sound"
  | "packaging"
  | "web"
  | "iconography"
  | "export";

export type DemoNodeStatus = "canonical" | "derived" | "deliverable";

export interface DemoNode {
  id: string;
  label: string;
  shortLabel: string;
  studio: DemoStudio;
  studioLabel: string;
  kind: string;
  status: DemoNodeStatus;
  format: string;
  ref: string;
  summary: string;
  /** Center coordinates inside the 1040 × 640 graph viewBox. */
  x: number;
  y: number;
}

export interface DemoEdge {
  id: string;
  from: string;
  to: string;
  relation: string;
}

export interface DemoColor {
  name: string;
  hex: string;
  role: string;
  ink: string;
}

export const DEMO_BRAND = {
  name: "Vela",
  slug: "vela",
  descriptor: "Botanicals for slow mornings",
  statement: "A slower kind of morning.",
  intro:
    "Cold-pressed citrus and botanicals, bottled in signal orange. Vela is a fictional brand used to demonstrate a complete BrandOS handover in the browser.",
  exportLabel: "Vela — Brand Handover 1.0",
  colors: [
    { name: "Signal", hex: "#FF5C35", role: "Primary · energy", ink: "#111315" },
    { name: "Ink", hex: "#111315", role: "Type · structure", ink: "#F4EFE7" },
    { name: "Bone", hex: "#F4EFE7", role: "Canvas · paper", ink: "#111315" },
    { name: "Tide", hex: "#0F766E", role: "Secondary · calm", ink: "#F4EFE7" },
    { name: "Honey", hex: "#E8B04B", role: "Accent · warmth", ink: "#111315" },
  ] satisfies DemoColor[],
  typography: [
    { role: "Display", family: "Geist Serif", usage: "Headlines, packaging fronts, campaign lines" },
    { role: "Interface", family: "Geist Sans", usage: "Body copy, navigation, labels" },
    { role: "Technical", family: "Geist Mono", usage: "Batch codes, provenance and metadata" },
  ],
} as const;

export const demoNodes: DemoNode[] = [
  {
    id: "vela-palette",
    label: "Vela Palette",
    shortLabel: "Palette",
    studio: "universe",
    studioLabel: "Brand Universe",
    kind: "Design tokens",
    status: "canonical",
    format: "JSON · 5 color tokens + type scale",
    ref: "brand://universe/vela-palette",
    summary:
      "Canonical color and typography tokens. Every studio resolves brand values from this single source instead of hard-coding them per file.",
    x: 112,
    y: 92,
  },
  {
    id: "vela-symbol",
    label: "Vela Symbol",
    shortLabel: "Symbol",
    studio: "canvas",
    studioLabel: "Canvas Studio",
    kind: "Vector master",
    status: "canonical",
    format: "SVG · 120 × 120 artboard",
    ref: "brand://canvas/vela-symbol",
    summary:
      "The authoritative vector mark drawn on a 120 px artboard. Its geometry feeds every downstream derivative in this handover.",
    x: 112,
    y: 306,
  },
  {
    id: "vela-sonic",
    label: "Vela Sonic ID",
    shortLabel: "Sonic ID",
    studio: "sound",
    studioLabel: "Sound Studio",
    kind: "Sonic master",
    status: "canonical",
    format: "3-note motif · 4.8 s timebase",
    ref: "brand://sound/vela-sonic-id",
    summary:
      "Three ascending notes sharing Motion Studio's 4.8-second timebase. In this browser demo the motif is synthesized live with the Web Audio API.",
    x: 112,
    y: 530,
  },
  {
    id: "vela-wordmark",
    label: "Vela Wordmark",
    shortLabel: "Wordmark",
    studio: "canvas",
    studioLabel: "Canvas Studio",
    kind: "Lockup",
    status: "derived",
    format: "SVG · 320 × 120",
    ref: "brand://canvas/vela-wordmark",
    summary:
      "Symbol geometry paired with the Vela wordmark and tokenised spacing. Used across packaging, motion and the web launch hero.",
    x: 370,
    y: 222,
  },
  {
    id: "vela-folders",
    label: "Branded Folder Family",
    shortLabel: "Folder family",
    studio: "iconography",
    studioLabel: "Brand Iconography",
    kind: "OS icon set",
    status: "derived",
    format: "SVG · 512 / 256 / 128 / 32 px",
    ref: "brand://iconography/vela-folders",
    summary:
      "One mark, four native handover sizes. A revision to the Canvas symbol or palette is traced here through the dependency graph.",
    x: 370,
    y: 468,
  },
  {
    id: "vela-packaging",
    label: "Retail Carton",
    shortLabel: "Packaging",
    studio: "packaging",
    studioLabel: "Mockups & Packaging",
    kind: "Packaging render",
    status: "derived",
    format: "Parametric dieline · 3D scene",
    ref: "brand://packaging/vela-carton",
    summary:
      "A deterministic micrometre dieline and fold structure with the Vela lockup and palette applied across the carton faces.",
    x: 636,
    y: 100,
  },
  {
    id: "vela-motion",
    label: "Logo Reveal",
    shortLabel: "Motion",
    studio: "motion",
    studioLabel: "Motion Studio",
    kind: "Motion composition",
    status: "derived",
    format: "4.8 s · 2D / 2.5D layers",
    ref: "brand://motion/vela-reveal",
    summary:
      "A 4.8-second reveal built from separate Canvas layers and scored to the Vela Sonic ID on one shared timebase.",
    x: 636,
    y: 300,
  },
  {
    id: "vela-web",
    label: "Launch Hero",
    shortLabel: "Web hero",
    studio: "web",
    studioLabel: "Web Studio",
    kind: "Web section",
    status: "derived",
    format: "Responsive section · brand tokens",
    ref: "brand://web/vela-hero",
    summary:
      "A brand-token-driven launch section assembling the wordmark, palette and motion. Recreated as a live preview inside this portal.",
    x: 636,
    y: 492,
  },
  {
    id: "vela-portal",
    label: "Client Handover Portal",
    shortLabel: "Handover portal",
    studio: "export",
    studioLabel: "Universal Handover",
    kind: "Delivery package",
    status: "deliverable",
    format: "HTML portal + provenance manifest",
    ref: "brand://export/vela-handover",
    summary:
      "The final client package. It resolves every deliverable above and publishes this manifest. This page is a live, browser-native recreation of that handover.",
    x: 898,
    y: 300,
  },
];

export const demoEdges: DemoEdge[] = [
  { id: "e1", from: "vela-palette", to: "vela-wordmark", relation: "type + color" },
  { id: "e2", from: "vela-palette", to: "vela-folders", relation: "palette" },
  { id: "e3", from: "vela-palette", to: "vela-packaging", relation: "tokens" },
  { id: "e4", from: "vela-palette", to: "vela-web", relation: "tokens" },
  { id: "e5", from: "vela-symbol", to: "vela-wordmark", relation: "geometry" },
  { id: "e6", from: "vela-symbol", to: "vela-folders", relation: "vector mark" },
  { id: "e7", from: "vela-symbol", to: "vela-motion", relation: "separate layers" },
  { id: "e8", from: "vela-sonic", to: "vela-motion", relation: "score sync" },
  { id: "e9", from: "vela-wordmark", to: "vela-packaging", relation: "lockup" },
  { id: "e10", from: "vela-wordmark", to: "vela-motion", relation: "lockup" },
  { id: "e11", from: "vela-wordmark", to: "vela-web", relation: "lockup" },
  { id: "e12", from: "vela-folders", to: "vela-portal", relation: "icon family" },
  { id: "e13", from: "vela-packaging", to: "vela-portal", relation: "3D render" },
  { id: "e14", from: "vela-motion", to: "vela-web", relation: "hero motion" },
  { id: "e15", from: "vela-motion", to: "vela-portal", relation: "motion cut" },
  { id: "e16", from: "vela-web", to: "vela-portal", relation: "web capture" },
];

export const DEMO_GRAPH_BOUNDS = { width: 1040, height: 640 } as const;

export const demoFolderSizes = [512, 256, 128, 32] as const;
export type DemoFolderSize = (typeof demoFolderSizes)[number];

export const demoFolderSizeMeta: Record<
  DemoFolderSize,
  { label: string; usage: string; display: number; fitNote: string }
> = {
  512: {
    label: "512 × 512",
    usage: "Master · store, dock and large previews",
    display: 300,
    fitNote: "Vector master shown scaled to fit",
  },
  256: {
    label: "256 × 256",
    usage: "Desktop and library views",
    display: 256,
    fitNote: "Rendered at 1:1",
  },
  128: {
    label: "128 × 128",
    usage: "Folder and grid views",
    display: 128,
    fitNote: "Rendered at 1:1",
  },
  32: {
    label: "32 × 32",
    usage: "List and small icon contexts",
    display: 32,
    fitNote: "Rendered at 1:1",
  },
};

export const demoFolderCategories = [
  { index: "01", label: "Identity" },
  { index: "02", label: "Canvas" },
  { index: "03", label: "Motion" },
  { index: "04", label: "Sound" },
  { index: "05", label: "Packaging" },
  { index: "06", label: "Web" },
  { index: "07", label: "Icons" },
  { index: "08", label: "Export" },
] as const;

export const DEMO_MOTION_DURATION_MS = 4800;

export const demoMotionBeats = [
  {
    at: 0,
    seekMs: 420,
    timecode: "00.0 — 00.9",
    label: "Mark resolves",
    description: "Signal dot lands first; the V-shape rises from the baseline as separate Canvas layers.",
  },
  {
    at: 0.22,
    seekMs: 1850,
    timecode: "01.0 — 02.4",
    label: "Wordmark tracks in",
    description: "The Vela lockup settles from wide tracking into place over the first sonic note.",
  },
  {
    at: 0.52,
    seekMs: 3050,
    timecode: "02.5 — 03.8",
    label: "Line + promise",
    description: "The horizon rule draws under the line as the motif lifts toward its final note.",
  },
  {
    at: 0.8,
    seekMs: 4200,
    timecode: "03.9 — 04.8",
    label: "Brand hold",
    description: "Everything resolves into a calm end frame: one mark, one lockup, one sonic signature.",
  },
] as const;

export const demoSonicNotes = [
  { time: 0.55, duration: 1.05, frequency: 261.63, label: "C4", gain: 0.16 },
  { time: 1.55, duration: 1.25, frequency: 392.0, label: "G4", gain: 0.13 },
  { time: 2.8, duration: 1.55, frequency: 659.25, label: "E5", gain: 0.11 },
  { time: 3.45, duration: 1.15, frequency: 523.25, label: "C5", gain: 0.06 },
] as const;

export const demoHandoverFiles = [
  {
    slug: "symbol",
    name: "vela-symbol.svg",
    label: "Vela symbol",
    meta: "Vector master · 120 × 120 · ink on transparent",
    group: "01_identity",
  },
  {
    slug: "wordmark",
    name: "vela-wordmark.svg",
    label: "Vela wordmark",
    meta: "Horizontal lockup · 320 × 120",
    group: "01_identity",
  },
  {
    slug: "app-icon",
    name: "vela-app-icon.svg",
    label: "Vela app icon",
    meta: "Rounded square · 512 × 512",
    group: "01_identity",
  },
  {
    slug: "tokens",
    name: "vela-tokens.json",
    label: "Design tokens",
    meta: "Color, typography and motion tokens",
    group: "01_identity",
  },
  {
    slug: "folder",
    name: "vela-folder-512.svg",
    label: "Branded folder",
    meta: "OS folder master · 512 × 512",
    group: "02_iconography",
  },
  {
    slug: "manifest",
    name: "vela-handover-manifest.json",
    label: "Handover manifest",
    meta: "Entities, edges, validation checks and asset index",
    group: "00_manifest",
  },
] as const;

export type DemoAssetSlug = (typeof demoHandoverFiles)[number]["slug"];

export const demoAssetSlugs = demoHandoverFiles.map((file) => file.slug) as DemoAssetSlug[];
