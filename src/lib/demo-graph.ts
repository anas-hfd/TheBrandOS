import {
  DEMO_BRAND,
  DEMO_MOTION_DURATION_MS,
  demoEdges,
  demoFolderSizes,
  demoNodes,
  type DemoEdge,
  type DemoNode,
} from "@/content/demo";

export interface DemoGraphCheck {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

export interface DemoGraphValidation {
  valid: boolean;
  passed: number;
  total: number;
  checks: DemoGraphCheck[];
}

export interface DemoGraphPayload {
  schemaVersion: "1.0";
  sample: true;
  brand: typeof DEMO_BRAND;
  nodes: DemoNode[];
  edges: DemoEdge[];
  counts: {
    nodes: number;
    edges: number;
    canonical: number;
    derived: number;
    deliverables: number;
  };
  validation: DemoGraphValidation;
}

export function getDownstreamIds(
  startId: string,
  edges: DemoEdge[] = demoEdges,
): Set<string> {
  const downstream = new Set<string>();
  const queue = [startId];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current) continue;
    for (const edge of edges) {
      if (edge.from === current && !downstream.has(edge.to)) {
        downstream.add(edge.to);
        queue.push(edge.to);
      }
    }
  }

  return downstream;
}

export function getUpstreamIds(
  startId: string,
  edges: DemoEdge[] = demoEdges,
): Set<string> {
  const upstream = new Set<string>();
  const queue = [startId];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current) continue;
    for (const edge of edges) {
      if (edge.to === current && !upstream.has(edge.from)) {
        upstream.add(edge.from);
        queue.push(edge.from);
      }
    }
  }

  return upstream;
}

function graphIsAcyclic(nodes: DemoNode[], edges: DemoEdge[]): boolean {
  const indegree = new Map<string, number>();
  const adjacency = new Map<string, string[]>();

  for (const node of nodes) {
    indegree.set(node.id, 0);
    adjacency.set(node.id, []);
  }

  for (const edge of edges) {
    if (!indegree.has(edge.from) || !indegree.has(edge.to)) continue;
    indegree.set(edge.to, (indegree.get(edge.to) ?? 0) + 1);
    adjacency.get(edge.from)?.push(edge.to);
  }

  const queue = nodes
    .filter((node) => (indegree.get(node.id) ?? 0) === 0)
    .map((node) => node.id);
  let visited = 0;

  while (queue.length > 0) {
    const id = queue.shift();
    if (!id) continue;
    visited += 1;
    for (const next of adjacency.get(id) ?? []) {
      const remaining = (indegree.get(next) ?? 0) - 1;
      indegree.set(next, remaining);
      if (remaining === 0) queue.push(next);
    }
  }

  return visited === nodes.length;
}

export function validateDemoGraph(
  nodes: DemoNode[] = demoNodes,
  edges: DemoEdge[] = demoEdges,
): DemoGraphValidation {
  const nodeIds = new Set(nodes.map((node) => node.id));
  const incoming = new Map<string, number>();
  const outgoing = new Map<string, number>();

  for (const node of nodes) {
    incoming.set(node.id, 0);
    outgoing.set(node.id, 0);
  }

  let danglingEdges = 0;
  for (const edge of edges) {
    if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to) || edge.from === edge.to) {
      danglingEdges += 1;
      continue;
    }
    outgoing.set(edge.from, (outgoing.get(edge.from) ?? 0) + 1);
    incoming.set(edge.to, (incoming.get(edge.to) ?? 0) + 1);
  }

  const sourcesWithoutIncoming = nodes.filter(
    (node) => node.status !== "canonical" && (incoming.get(node.id) ?? 0) === 0,
  );
  const deadEnds = nodes.filter(
    (node) => node.status !== "deliverable" && (outgoing.get(node.id) ?? 0) === 0,
  );
  const tokenPattern = /^#[0-9A-Fa-f]{6}$/;
  const validTokens = DEMO_BRAND.colors.every(
    (color) => tokenPattern.test(color.hex) && tokenPattern.test(color.ink),
  );
  const sizesCorrect =
    demoFolderSizes.length === 4 &&
    demoFolderSizes[0] === 512 &&
    demoFolderSizes[1] === 256 &&
    demoFolderSizes[2] === 128 &&
    demoFolderSizes[3] === 32;
  const timebaseMs = 4800;
  const sharedTimebase =
    DEMO_MOTION_DURATION_MS === timebaseMs &&
    nodes.find((node) => node.id === "vela-motion")?.format.includes("4.8 s") === true &&
    nodes.find((node) => node.id === "vela-sonic")?.format.includes("4.8 s") === true;

  const checks: DemoGraphCheck[] = [
    {
      id: "edge-integrity",
      label: "Every dependency resolves",
      passed: danglingEdges === 0,
      detail:
        danglingEdges === 0
          ? `${edges.length} of ${edges.length} edges resolve to known entities.`
          : `${danglingEdges} unresolved edge(s) found.`,
    },
    {
      id: "provenance",
      label: "Every derivative has a source",
      passed: sourcesWithoutIncoming.length === 0,
      detail:
        sourcesWithoutIncoming.length === 0
          ? "All derived assets and deliverables trace back to a canonical entity."
          : `Missing provenance on: ${sourcesWithoutIncoming.map((node) => node.id).join(", ")}.`,
    },
    {
      id: "delivery",
      label: "No orphaned entities",
      passed: deadEnds.length === 0,
      detail:
        deadEnds.length === 0
          ? "Every studio entity reaches at least one downstream output."
          : `No downstream consumer for: ${deadEnds.map((node) => node.id).join(", ")}.`,
    },
    {
      id: "acyclic",
      label: "Dependency graph is acyclic",
      passed: graphIsAcyclic(nodes, edges),
      detail: "No circular provenance chains; every path moves source → deliverable.",
    },
    {
      id: "tokens",
      label: "Brand tokens are valid",
      passed: validTokens && DEMO_BRAND.colors.length === 5,
      detail: `${DEMO_BRAND.colors.length} color tokens with paired foreground contrast values.`,
    },
    {
      id: "timebase",
      label: "Motion and sound share one timebase",
      passed: sharedTimebase,
      detail: "Logo reveal and sonic ID both run on a 4.8-second timeline.",
    },
    {
      id: "folder-sizes",
      label: "All four handover icon sizes exist",
      passed: sizesCorrect,
      detail: "512 / 256 / 128 / 32 px folder targets are declared by the icon studio.",
    },
  ];

  const passed = checks.filter((check) => check.passed).length;
  return { valid: passed === checks.length, passed, total: checks.length, checks };
}

export function getDemoGraphPayload(): DemoGraphPayload {
  const validation = validateDemoGraph(demoNodes, demoEdges);
  return {
    schemaVersion: "1.0",
    sample: true,
    brand: DEMO_BRAND,
    nodes: demoNodes,
    edges: demoEdges,
    counts: {
      nodes: demoNodes.length,
      edges: demoEdges.length,
      canonical: demoNodes.filter((node) => node.status === "canonical").length,
      derived: demoNodes.filter((node) => node.status === "derived").length,
      deliverables: demoNodes.filter((node) => node.status === "deliverable").length,
    },
    validation,
  };
}
