"use client";

import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Info,
  XCircle,
} from "lucide-react";
import { useMemo, useState, type KeyboardEvent } from "react";

import type { DemoEdge, DemoNode, DemoNodeStatus } from "@/content/demo";
import {
  getDownstreamIds,
  type DemoGraphPayload,
} from "@/lib/demo-graph";
import { cn } from "@/lib/utils";

const NODE_W = 184;
const NODE_H = 60;

const STATUS_COPY: Record<DemoNodeStatus, string> = {
  canonical: "Canonical source — safe to propagate from",
  derived: "Derived asset — tracks its upstream source",
  deliverable: "Deliverable — resolved into the handover",
};

const STATUS_LABEL: Record<DemoNodeStatus, string> = {
  canonical: "Canonical",
  derived: "Derived",
  deliverable: "Deliverable",
};

interface EdgeGeometry {
  d: string;
  lx: number;
  ly: number;
}

function getEdgeGeometry(from: DemoNode, to: DemoNode): EdgeGeometry {
  const x1 = from.x + NODE_W / 2;
  const y1 = from.y;
  const x2 = to.x - NODE_W / 2;
  const y2 = to.y;

  if (x2 - x1 < 28) {
    const sy = from.y + NODE_H / 2;
    const ty = to.y - NODE_H / 2;
    const bend = Math.max(34, (ty - sy) * 0.45);
    return {
      d: `M ${from.x} ${sy} C ${from.x} ${sy + bend}, ${to.x} ${ty - bend}, ${to.x} ${ty}`,
      lx: to.x + 50,
      ly: (sy + ty) / 2 + 4,
    };
  }

  const dx = x2 - x1;
  const c = Math.max(36, dx * 0.44);
  const p1 = { x: x1 + c, y: y1 };
  const p2 = { x: x2 - c, y: y2 };
  const t = from.id === "vela-folders" && to.id === "vela-portal" ? 0.34 : 0.5;
  const mt = 1 - t;
  const lx =
    mt ** 3 * x1 + 3 * mt ** 2 * t * p1.x + 3 * mt * t ** 2 * p2.x + t ** 3 * x2;
  const ly =
    mt ** 3 * y1 + 3 * mt ** 2 * t * p1.y + 3 * mt * t ** 2 * p2.y + t ** 3 * y2 - 8;

  return {
    d: `M ${x1} ${y1} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${x2} ${y2}`,
    lx,
    ly,
  };
}

type VerifyState =
  | { status: "idle"; message: string }
  | { status: "checking"; message: string }
  | { status: "ok"; message: string }
  | { status: "error"; message: string };

export function DemoGraph({ graph }: { graph: DemoGraphPayload }) {
  const [selectedId, setSelectedId] = useState("vela-symbol");
  const [impactMode, setImpactMode] = useState(false);
  const [verifyState, setVerifyState] = useState<VerifyState>({
    status: "idle",
    message: "Rendered from the same payload served at /api/demo/graph.",
  });

  const nodeMap = useMemo(
    () => new Map(graph.nodes.map((node) => [node.id, node])),
    [graph.nodes],
  );

  const selected = nodeMap.get(selectedId) ?? graph.nodes[0];
  if (!selected) return null;

  const downstream = getDownstreamIds(selected.id, graph.edges);
  const incoming = graph.edges.filter((edge) => edge.to === selected.id);
  const outgoing = graph.edges.filter((edge) => edge.from === selected.id);

  const directIds = new Set<string>([selected.id]);
  for (const edge of graph.edges) {
    if (edge.from === selected.id) directIds.add(edge.to);
    if (edge.to === selected.id) directIds.add(edge.from);
  }

  const impactIds = new Set<string>([selected.id, ...downstream]);
  const activeIds = impactMode ? impactIds : directIds;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setImpactMode(false);
  };

  const handleNodeKeyDown = (event: KeyboardEvent<SVGGElement>, id: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleSelect(id);
    }
  };

  const verifyGraph = async () => {
    setVerifyState({ status: "checking", message: "Calling /api/demo/graph…" });
    try {
      const response = await fetch("/api/demo/graph", {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);

      const payload = (await response.json()) as Partial<DemoGraphPayload>;
      if (
        !Array.isArray(payload.nodes) ||
        !Array.isArray(payload.edges) ||
        !payload.validation
      ) {
        throw new Error("Unexpected payload");
      }

      const remoteIds = new Set(payload.nodes.map((node) => node.id));
      const sameNodes =
        remoteIds.size === graph.nodes.length &&
        graph.nodes.every((node) => remoteIds.has(node.id));
      const sameEdges = payload.edges.length === graph.edges.length;
      const valid = payload.validation.valid === true;

      if (!sameNodes || !sameEdges || !valid) {
        throw new Error("Live graph payload does not match the rendered handover");
      }

      setVerifyState({
        status: "ok",
        message: `API verified · ${payload.nodes.length} nodes · ${payload.edges.length} edges · ${payload.validation.passed}/${payload.validation.total} checks pass.`,
      });
    } catch {
      setVerifyState({
        status: "error",
        message: "Live API check failed. Try again in a moment.",
      });
    }
  };

  const edgeIsActive = (edge: DemoEdge) => {
    if (impactMode) return impactIds.has(edge.from) && impactIds.has(edge.to);
    return edge.from === selected.id || edge.to === selected.id;
  };

  return (
    <div className="graph-panel">
      <div className="panel-heading">
        <div>
          <p className="portal-kicker mono">Brand Universe / canonical dependency graph</p>
          <h2>Every derivative knows its source.</h2>
        </div>
        <p>
          Select any entity to inspect its provenance. Turn on downstream tracing to see exactly
          which assets and deliverables are affected by a change at the source.
        </p>
      </div>

      <div className="graph-workspace">
        <div className="graph-main">
          <div className="graph-toolbar">
            <span className="graph-toolbar-title mono">
              <GitBranch size={14} aria-hidden />
              Vela graph · {graph.nodes.length} entities · {graph.edges.length} edges
            </span>
            <div className="graph-legend mono" aria-label="Node status legend">
              <span><i className="legend-dot legend-dot--canonical" />Canonical</span>
              <span><i className="legend-dot legend-dot--derived" />Derived</span>
              <span><i className="legend-dot legend-dot--deliverable" />Deliverable</span>
            </div>
          </div>

          <div
            className="graph-scroll"
            tabIndex={0}
            role="region"
            aria-label="Scrollable dependency graph. Use the entity buttons below for keyboard navigation."
          >
            <svg
              viewBox="0 0 1040 600"
              className="graph-svg"
              xmlns="http://www.w3.org/2000/svg"
              aria-labelledby="graph-svg-title"
            >
              <title id="graph-svg-title">
                Vela dependency graph. Select an entity to inspect its sources and dependents.
              </title>
              <defs>
                <pattern id="graph-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.07)" />
                </pattern>
                {(["idle", "active"] as const).map((state) => (
                  <marker
                    key={state}
                    id={`graph-arrow-${state}`}
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path
                      d="M 0 1.2 L 8 5 L 0 8.8"
                      fill="none"
                      stroke={state === "active" ? "#FF5C35" : "rgba(244,239,231,0.28)"}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </marker>
                ))}
              </defs>

              <rect width="1040" height="600" fill="#0D0D11" />
              <rect width="1040" height="600" fill="url(#graph-dots)" />

              <text x="112" y="26" textAnchor="middle" className="graph-col-label">
                Sources
              </text>
              <text x="503" y="26" textAnchor="middle" className="graph-col-label">
                Studio derivatives
              </text>
              <text x="898" y="26" textAnchor="middle" className="graph-col-label">
                Deliverable
              </text>

              <g className="graph-edges">
                {graph.edges.map((edge) => {
                  const from = nodeMap.get(edge.from);
                  const to = nodeMap.get(edge.to);
                  if (!from || !to) return null;
                  const geometry = getEdgeGeometry(from, to);
                  const active = edgeIsActive(edge);
                  return (
                    <g key={edge.id}>
                      <path
                        d={geometry.d}
                        className={cn("graph-edge", active && "is-active")}
                        markerEnd={`url(#graph-arrow-${active ? "active" : "idle"})`}
                      />
                      {active ? (
                        <text
                          x={geometry.lx}
                          y={geometry.ly}
                          textAnchor="middle"
                          className="graph-edge-label"
                        >
                          {edge.relation}
                        </text>
                      ) : null}
                    </g>
                  );
                })}
              </g>

              <g className="graph-nodes">
                {graph.nodes.map((node) => {
                  const isSelected = node.id === selected.id;
                  const isActive = activeIds.has(node.id);
                  const isImpacted = impactMode && downstream.has(node.id);
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x - NODE_W / 2} ${node.y - NODE_H / 2})`}
                      className={cn(
                        "graph-node",
                        `graph-node--${node.status}`,
                        isSelected && "is-selected",
                        isActive && !isSelected && "is-active",
                        isImpacted && "is-impacted",
                        !isActive && "is-dimmed",
                      )}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`${node.label}, ${STATUS_LABEL[node.status]}, ${node.studioLabel}`}
                      onClick={() => handleSelect(node.id)}
                      onKeyDown={(event) => handleNodeKeyDown(event, node.id)}
                    >
                      <rect
                        width={NODE_W}
                        height={NODE_H}
                        rx="12"
                        className="graph-node-box"
                      />
                      <circle cx={NODE_W - 16} cy="17" r="4" className="graph-node-dot" />
                      <text x="15" y="26" className="graph-node-label">
                        {node.label}
                      </text>
                      <text x="15" y="43" className="graph-node-meta">
                        {node.studioLabel.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="graph-entity-bar">
            <span className="mono graph-entity-label">Jump to</span>
            <div className="graph-entity-chips">
              {graph.nodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  className={cn(
                    "graph-entity-chip",
                    node.id === selected.id && "is-active",
                  )}
                  aria-pressed={node.id === selected.id}
                  onClick={() => handleSelect(node.id)}
                >
                  {node.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="graph-inspector" aria-live="polite">
          <div className="graph-inspector-inner" key={selected.id}>
            <div className="graph-inspector-top mono">
              <span>Selected entity</span>
              <span className={`node-status node-status--${selected.status}`}>
                <span className="dot" aria-hidden />
                {STATUS_LABEL[selected.status]}
              </span>
            </div>

            <h3>{selected.label}</h3>
            <p className="graph-inspector-meta mono">
              {selected.studioLabel} · {selected.kind}
            </p>
            <p className="graph-inspector-summary">{selected.summary}</p>

            <dl className="graph-facts">
              <div>
                <dt className="mono">Format</dt>
                <dd>{selected.format}</dd>
              </div>
              <div>
                <dt className="mono">Provenance ref</dt>
                <dd className="mono graph-ref">{selected.ref}</dd>
              </div>
              <div>
                <dt className="mono">Meaning</dt>
                <dd>{STATUS_COPY[selected.status]}</dd>
              </div>
            </dl>

            <button
              type="button"
              className={cn("impact-toggle", impactMode && "is-active")}
              aria-pressed={impactMode}
              disabled={downstream.size === 0}
              onClick={() => setImpactMode((value) => !value)}
            >
              <span className="impact-toggle-icon" aria-hidden>
                {impactMode ? <CheckCircle2 size={16} /> : <ArrowRight size={16} />}
              </span>
              <span className="impact-toggle-text">
                <strong>
                  {downstream.size === 0
                    ? "Final deliverable"
                    : impactMode
                      ? `Showing ${downstream.size} downstream node${downstream.size === 1 ? "" : "s"}`
                      : `Trace ${downstream.size} downstream node${downstream.size === 1 ? "" : "s"}`}
                </strong>
                <span>
                  {downstream.size === 0
                    ? "Nothing depends on this entity."
                    : "Highlight everything that depends on this entity."}
                </span>
              </span>
            </button>

            <div className="graph-rel">
              <span className="graph-rel-title mono">Resolves from ({incoming.length})</span>
              <div className="graph-rel-chips">
                {incoming.length > 0 ? (
                  incoming.map((edge) => {
                    const node = nodeMap.get(edge.from);
                    if (!node) return null;
                    return (
                      <button
                        key={edge.id}
                        type="button"
                        onClick={() => handleSelect(node.id)}
                      >
                        {node.shortLabel}
                        <span className="mono">{edge.relation}</span>
                      </button>
                    );
                  })
                ) : (
                  <span className="graph-rel-empty">
                    Canonical source — no upstream dependencies.
                  </span>
                )}
              </div>
            </div>

            <div className="graph-rel">
              <span className="graph-rel-title mono">Used by ({outgoing.length})</span>
              <div className="graph-rel-chips">
                {outgoing.length > 0 ? (
                  outgoing.map((edge) => {
                    const node = nodeMap.get(edge.to);
                    if (!node) return null;
                    return (
                      <button
                        key={edge.id}
                        type="button"
                        onClick={() => handleSelect(node.id)}
                      >
                        {node.shortLabel}
                        <span className="mono">{edge.relation}</span>
                      </button>
                    );
                  })
                ) : (
                  <span className="graph-rel-empty">
                    Final package — nothing downstream.
                  </span>
                )}
              </div>
            </div>

            {impactMode && downstream.size > 0 ? (
              <div className="graph-impact-list">
                <span className="graph-rel-title mono">
                  Downstream set ({downstream.size})
                </span>
                <ol>
                  {graph.nodes
                    .filter((node) => downstream.has(node.id))
                    .map((node) => (
                      <li key={node.id}>
                        <span className="dot" aria-hidden />
                        <span>{node.label}</span>
                        <span className="mono">{STATUS_LABEL[node.status]}</span>
                      </li>
                    ))}
                </ol>
              </div>
            ) : null}

            <div className="graph-verify">
              <button
                type="button"
                className="graph-verify-btn"
                onClick={verifyGraph}
                disabled={verifyState.status === "checking"}
              >
                <GitBranch size={14} aria-hidden />
                {verifyState.status === "checking"
                  ? "Checking live API…"
                  : "Re-verify from live API"}
              </button>
              <p
                className={cn(
                  "graph-verify-msg mono",
                  verifyState.status === "ok" && "is-ok",
                  verifyState.status === "error" && "is-error",
                )}
                role="status"
                aria-live="polite"
              >
                {verifyState.status === "ok" ? (
                  <CheckCircle2 size={13} aria-hidden />
                ) : verifyState.status === "error" ? (
                  <XCircle size={13} aria-hidden />
                ) : (
                  <Info size={13} aria-hidden />
                )}
                <span>{verifyState.message}</span>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
