export type StatusTone = "live" | "sprint" | "next";

export interface StatusRow {
  id: string;
  capability: string;
  statusLabel: string;
  tone: StatusTone;
  details: string;
}

export const statusNote =
  "BrandOS is currently in active early development (pre-Alpha). No studio or feature set is final—we are actively polishing core engines and expanding every studio toward full production readiness.";

export const statusRows: StatusRow[] = [
  {
    id: "core",
    capability: "Local-First Desktop Core (Rust + Tauri + React)",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    details:
      "Fast project creation, .brandos persistence, async batched Canvas saves and the security-hardened brandos:// asset protocol.",
  },
  {
    id: "canvas-motion",
    capability: "Canvas → Motion Separate-Layers Pipeline",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    details:
      "Vector authoring, the 5-region Motion IDE, Whole Artboard and Separate Layers import, 2D/2.5D/3D layer spaces, and persistent reload.",
  },
  {
    id: "sound",
    capability: "Sound Studio & Live Motion Video Preview",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    details:
      "Auto-initialized audio workspace with synchronized Motion video playback and a multitrack timeline foundation.",
  },
  {
    id: "packaging",
    capability: "Packaging, Native Branded Folders & Batch Export Pipeline",
    statusLabel: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
    tone: "live",
    details:
      "Parametric dielines and 3D visualization, native branded OS folder architecture (512–32 px), batch multi-format/multi-dimension export, and HTML Client Delivery Portal output.",
  },
  {
    id: "fidelity",
    capability: "Unified Cross-Studio Fidelity, Graph & Export Hardening",
    statusLabel: "In Active Sprint",
    tone: "sprint",
    details:
      "Canonical SVG and gradient rasterizer across 3D and Web, expanded Packaging archetypes, a precision keyframe curve editor, and zero-error handover validation.",
  },
  {
    id: "ai",
    capability: "Model-Agnostic BYO-AI, AI-to-Vector Cycle & Voice-to-Web Continuity",
    statusLabel: "Next Milestone",
    tone: "next",
    details:
      "Connect any AI provider (Claude, ChatGPT, Google Gemini/Flow/Veo, and specialized image, video, and voice models), vectorize AI logos into editable geometry, generate full websites/webapps/dashboards, and deploy Sound Studio voices into live Web Voice Agents.",
  },
];

export const statusFilterLabels: Record<"all" | StatusTone, string> = {
  all: "All capabilities",
  live: "PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT",
  sprint: "In Active Sprint",
  next: "Next Milestone",
};
