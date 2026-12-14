export const DEMO_TABS = [
  { id: "overview", label: "Overview" },
  { id: "assets", label: "Brand assets" },
  { id: "motion", label: "Motion & sound" },
  { id: "icons", label: "Iconography" },
  { id: "graph", label: "Dependency graph" },
  { id: "handover", label: "Handover" },
] as const;

export type DemoTab = (typeof DEMO_TABS)[number]["id"];
