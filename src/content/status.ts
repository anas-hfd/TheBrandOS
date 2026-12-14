export type StatusTone = "live" | "sprint" | "next";

export interface StatusRow {
  id: string;
  capability: string;
  statusLabel: string;
  tone: StatusTone;
  details: string;
}

export const statusRows: StatusRow[] = [
  {
    id: "core",
    capability: "Local-First Desktop Core (Rust + Tauri + React)",
    statusLabel: "Live in Alpha",
    tone: "live",
    details:
      "Fast project creation, .brandos persistence, async batched Canvas saves and the security-hardened brandos:// asset protocol.",
  },
  {
    id: "canvas-motion",
    capability: "Canvas → Motion Separate-Layers Pipeline",
    statusLabel: "Live in Alpha",
    tone: "live",
    details:
      "Vector authoring, the 5-region Motion IDE, Whole Artboard and Separate Layers import, 2D/2.5D/3D layer spaces, and persistent reload.",
  },
  {
    id: "sound",
    capability: "Sound Studio & Live Motion Video Preview",
    statusLabel: "Live in Alpha",
    tone: "live",
    details:
      "Auto-initialized audio workspace with synchronized Motion video playback and a multitrack timeline foundation.",
  },
  {
    id: "packaging",
    capability: "Packaging, Branded Folders & Client Delivery Portal",
    statusLabel: "Live in Alpha",
    tone: "live",
    details:
      "Parametric dielines and 3D visualization, the 4-size OS folder icon studio, and structured HTML Client Delivery Portal export.",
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
    capability: "Brand Universe AI, Studio AI Agents & Voice-to-Web Continuity",
    statusLabel: "Next Milestone",
    tone: "next",
    details:
      "Universe-level AI orchestration, per-studio specialist AI integrations, and deploying Sound Studio voices directly into Web Studio AI Voice Agents.",
  },
];

export const statusFilterLabels: Record<"all" | StatusTone, string> = {
  all: "All capabilities",
  live: "Live in Alpha",
  sprint: "In Active Sprint",
  next: "Next Milestone",
};
