"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

import { studioIcons } from "@/components/ui/studio-icons";
import { studios, type StudioId } from "@/content/studios";
import { cn } from "@/lib/utils";

function BlueprintGrid() {
  return (
    <>
      <defs>
        <pattern id="bp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 H 0 V 20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="280" fill="url(#bp-grid)" />
    </>
  );
}

function BlueprintMark({ x, y, scale = 1, tone = "accent" }: { x: number; y: number; scale?: number; tone?: "accent" | "light" }) {
  const fill = tone === "accent" ? "var(--violet-bright)" : "#F4F4F5";
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M13 18 L37 18 L62 88 L62 104 L48 104 Z" fill={fill} />
      <path d="M107 18 L83 18 L58 88 L58 104 L72 104 Z" fill={fill} />
      <circle cx="60" cy="31" r="7.5" fill="#F4F4F5" />
    </g>
  );
}

function StudioBlueprint({ studio }: { studio: StudioId }) {
  if (studio === "universe") {
    const satellites = [
      { x: 200, y: 34, l: "C" },
      { x: 304, y: 78, l: "M" },
      { x: 338, y: 156, l: "P" },
      { x: 286, y: 232, l: "W" },
      { x: 184, y: 246, l: "I" },
      { x: 88, y: 218, l: "S" },
      { x: 66, y: 118, l: "E" },
    ];
    return (
      <svg viewBox="0 0 400 280" className="studio-blueprint-svg" role="img" aria-label="Brand Universe hub-and-spoke schematic">
        <title>Brand Universe hub-and-spoke schematic</title>
        <BlueprintGrid />
        <circle cx="200" cy="140" r="108" className="bp-line--dim" fill="none" strokeDasharray="2 6" />
        <circle cx="200" cy="140" r="72" className="bp-line--dim" fill="none" />
        {satellites.map((sat) => (
          <line key={sat.l} x1="200" y1="140" x2={sat.x} y2={sat.y} className="bp-line bp-line--violet" />
        ))}
        <circle cx="200" cy="140" r="46" fill="rgba(124,58,237,0.2)" stroke="var(--violet-bright)" strokeWidth="1.4" />
        <circle cx="200" cy="140" r="54" fill="none" stroke="rgba(168,85,247,0.28)" strokeWidth="1" />
        <text x="200" y="136" textAnchor="middle" className="bp-label bp-label--light">BRAND</text>
        <text x="200" y="148" textAnchor="middle" className="bp-label bp-label--light">UNIVERSE</text>
        <circle cx="200" cy="158" r="2.2" fill="var(--emerald)" />
        {satellites.map((sat) => (
          <g key={sat.l}>
            <circle cx={sat.x} cy={sat.y} r="17" fill="#14141A" stroke="rgba(255,255,255,0.2)" />
            <text x={sat.x} y={sat.y + 3.5} textAnchor="middle" className="bp-label bp-label--light">
              {sat.l}
            </text>
          </g>
        ))}
        <text x="24" y="28" className="bp-label">CANONICAL GRAPH · 7 STUDIOS</text>
        <text x="376" y="262" textAnchor="end" className="bp-label bp-label--emerald">SYNCED</text>
      </svg>
    );
  }

  if (studio === "canvas") {
    return (
      <svg viewBox="0 0 400 280" className="studio-blueprint-svg" role="img" aria-label="Canvas Studio vector artboard schematic">
        <title>Canvas Studio vector artboard schematic</title>
        <BlueprintGrid />
        <rect x="52" y="38" width="296" height="196" rx="8" fill="#0C0C10" stroke="rgba(255,255,255,0.16)" />
        <path d="M52 38H348M52 234H348" className="bp-line--dim" />
        <path d="M96 38V234M140 38V234M184 38V234M228 38V234M272 38V234M316 38V234" stroke="rgba(255,255,255,0.035)" />
        <path d="M52 82H348M52 126H348M52 170H348M52 214H348" stroke="rgba(255,255,255,0.035)" />
        <path d="M52 210 L348 210" className="bp-line--dim" strokeDasharray="3 5" />
        <path d="M52 82 L348 82" className="bp-line--dim" strokeDasharray="3 5" />
        <path d="M112 186 C150 62 204 222 292 92" fill="none" stroke="var(--violet-bright)" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="112" y1="186" x2="154" y2="70" className="bp-line bp-line--violet" strokeDasharray="3 3" />
        <line x1="292" y1="92" x2="230" y2="202" className="bp-line bp-line--violet" strokeDasharray="3 3" />
        <circle cx="154" cy="70" r="4" fill="#0C0C10" stroke="var(--violet-bright)" strokeWidth="1.5" />
        <circle cx="230" cy="202" r="4" fill="#0C0C10" stroke="var(--violet-bright)" strokeWidth="1.5" />
        <rect x="106" y="180" width="12" height="12" fill="#0C0C10" stroke="#F4F4F5" strokeWidth="1.6" />
        <rect x="286" y="86" width="12" height="12" fill="var(--violet-bright)" stroke="#F4F4F5" strokeWidth="1.2" />
        <circle cx="292" cy="92" r="2.2" fill="#0C0C10" />
        <text x="64" y="28" className="bp-label">ARTBOARD 01 · 1440 × 960</text>
        <text x="336" y="256" textAnchor="end" className="bp-label bp-label--violet">BEZIER · 2 ANCHORS</text>
        <g transform="translate(314 22)">
          <rect width="58" height="20" rx="10" fill="#15151B" stroke="rgba(255,255,255,0.12)" />
          <circle cx="14" cy="10" r="4" fill="var(--violet-bright)" />
          <circle cx="28" cy="10" r="4" fill="var(--emerald)" />
          <circle cx="42" cy="10" r="4" fill="var(--amber)" />
        </g>
      </svg>
    );
  }

  if (studio === "motion") {
    const keyframes = [
      { y: 164, xs: [84, 150, 226, 304] },
      { y: 192, xs: [104, 186, 250, 322] },
      { y: 220, xs: [72, 140, 210, 286] },
    ];
    return (
      <svg viewBox="0 0 400 280" className="studio-blueprint-svg" role="img" aria-label="Motion Studio five-region compositor schematic">
        <title>Motion Studio five-region compositor schematic</title>
        <BlueprintGrid />
        {/* toolbar */}
        <rect x="20" y="18" width="360" height="22" rx="5" fill="#15151B" stroke="rgba(255,255,255,0.1)" />
        <circle cx="34" cy="29" r="3" fill="var(--violet-bright)" />
        <rect x="50" y="26" width="34" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
        <rect x="92" y="26" width="22" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
        <rect x="318" y="23" width="50" height="12" rx="6" fill="rgba(124,58,237,0.28)" stroke="rgba(168,85,247,0.6)" />
        {/* layers */}
        <rect x="20" y="48" width="104" height="82" rx="5" fill="#111116" stroke="rgba(255,255,255,0.1)" />
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            <rect x="28" y={58 + row * 17} width="8" height="8" rx="2" fill={row === 1 ? "var(--violet-bright)" : "rgba(255,255,255,0.16)"} />
            <rect x="42" y={60 + row * 17} width={row === 3 ? 36 : 58 - row * 6} height="4" rx="2" fill="rgba(255,255,255,0.22)" />
          </g>
        ))}
        {/* preview */}
        <rect x="132" y="48" width="156" height="82" rx="5" fill="#0B0B0F" stroke="rgba(255,255,255,0.14)" />
        <rect x="140" y="56" width="44" height="10" rx="5" fill="rgba(0,0,0,0.45)" />
        <text x="146" y="63.5" className="bp-label bp-label--tiny">00:02.14</text>
        <BlueprintMark x={166} y={68} scale={0.42} />
        <circle cx="272" cy="64" r="3.5" fill="var(--emerald)" />
        {/* inspector */}
        <rect x="296" y="48" width="84" height="82" rx="5" fill="#111116" stroke="rgba(255,255,255,0.1)" />
        <text x="305" y="63" className="bp-label bp-label--tiny">INSPECTOR</text>
        <rect x="305" y="72" width="30" height="18" rx="3" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" />
        <rect x="341" y="72" width="30" height="18" rx="3" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" />
        <rect x="305" y="98" width="66" height="5" rx="2.5" fill="rgba(255,255,255,0.14)" />
        <rect x="305" y="109" width="44" height="5" rx="2.5" fill="rgba(255,255,255,0.09)" />
        {/* timeline */}
        <rect x="20" y="138" width="360" height="122" rx="5" fill="#0E0E12" stroke="rgba(255,255,255,0.12)" />
        <rect x="20" y="138" width="92" height="122" rx="5" fill="#121217" />
        {["SYMBOL", "WORDMARK", "TAGLINE"].map((label, row) => (
          <g key={label}>
            <rect x="28" y={160 + row * 28} width="8" height="8" rx="2" fill={row === 0 ? "var(--violet-bright)" : "rgba(255,255,255,0.18)"} />
            <text x="42" y={168 + row * 28} className="bp-label bp-label--tiny">{label}</text>
            <line x1="20" y1={152 + row * 28} x2="380" y2={152 + row * 28} stroke="rgba(255,255,255,0.055)" />
          </g>
        ))}
        {[112, 168, 224, 280, 336].map((x) => (
          <g key={x}>
            <line x1={x} y1="152" x2={x} y2="260" stroke="rgba(255,255,255,0.055)" />
            <line x1={x} y1="138" x2={x} y2="144" stroke="rgba(255,255,255,0.22)" />
          </g>
        ))}
        {keyframes.map((lane, laneIndex) => (
          <g key={lane.y}>
            <line x1="112" y1={lane.y} x2="368" y2={lane.y} stroke="rgba(168,85,247,0.22)" strokeWidth="2" />
            {lane.xs.map((x, i) => (
              <rect
                key={`${lane.y}-${x}`}
                x={x - 4}
                y={lane.y - 4}
                width="8"
                height="8"
                rx="1.5"
                transform={`rotate(45 ${x} ${lane.y})`}
                fill={laneIndex === 1 && i === 1 ? "#F4F4F5" : "var(--violet-bright)"}
              />
            ))}
          </g>
        ))}
        <line x1="212" y1="138" x2="212" y2="260" stroke="#F4F4F5" strokeWidth="1.2" />
        <path d="M206 138 H218 L212 146 Z" fill="#F4F4F5" />
        <text x="26" y="30" className="bp-label bp-label--tiny" />
        <text x="366" y="156" textAnchor="end" className="bp-label bp-label--tiny">30 FPS</text>
      </svg>
    );
  }

  if (studio === "sound") {
    const bars = Array.from({ length: 54 }, (_, index) => {
      const value = Math.abs(Math.sin(index * 0.72) * Math.cos(index * 0.19));
      return Math.round(6 + value * 24);
    });
    return (
      <svg viewBox="0 0 400 280" className="studio-blueprint-svg" role="img" aria-label="Sound Studio synchronized waveform schematic">
        <title>Sound Studio synchronized waveform schematic</title>
        <BlueprintGrid />
        <rect x="22" y="22" width="356" height="66" rx="6" fill="#0C0C10" stroke="rgba(255,255,255,0.14)" />
        <text x="34" y="38" className="bp-label bp-label--tiny">MOTION PREVIEW · LOCKED</text>
        <BlueprintMark x={44} y={46} scale={0.34} />
        <rect x="106" y="50" width="116" height="9" rx="4.5" fill="rgba(255,255,255,0.28)" />
        <rect x="106" y="65" width="74" height="6" rx="3" fill="rgba(255,255,255,0.13)" />
        <circle cx="320" cy="55" r="14" fill="rgba(16,185,129,0.14)" stroke="var(--emerald)" />
        <path d="M315 55 L326 55 M322 50 L327 55 L322 60" fill="none" stroke="var(--emerald)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="22" y="102" width="356" height="154" rx="6" fill="#0E0E12" stroke="rgba(255,255,255,0.12)" />
        <text x="34" y="122" className="bp-label bp-label--tiny">SCORE A · SONIC ID</text>
        <text x="34" y="198" className="bp-label bp-label--tiny">SCORE B · AMBIENCE</text>
        {[118, 194, 242, 314].map((x) => (
          <line key={x} x1={x} y1="104" x2={x} y2="254" stroke="rgba(16,185,129,0.24)" strokeDasharray="2 4" />
        ))}
        {bars.map((height, index) => {
          const x = 34 + index * 6.3;
          const envelope = 0.4 + 0.6 * Math.sin((index / bars.length) * Math.PI);
          const h1 = Math.max(3, Math.round(height * envelope));
          return (
            <g key={index}>
              <rect x={x} y={148 - h1 / 2} width="3.2" height={h1} rx="1.6" fill={index < 26 ? "var(--violet-bright)" : "rgba(168,85,247,0.55)"} />
              <rect x={x} y={224 - Math.round(h1 * 0.55) / 2} width="3.2" height={Math.round(h1 * 0.55)} rx="1.6" fill="rgba(255,255,255,0.22)" />
            </g>
          );
        })}
        <line x1="242" y1="28" x2="242" y2="250" stroke="#F4F4F5" strokeWidth="1.2" />
        <path d="M236 22 H248 L242 30 Z" fill="#F4F4F5" />
        <circle cx="242" cy="244" r="3.5" fill="var(--emerald)" />
        <text x="366" y="244" textAnchor="end" className="bp-label bp-label--emerald">SHARED PLAYHEAD</text>
      </svg>
    );
  }

  if (studio === "packaging") {
    return (
      <svg viewBox="0 0 400 280" className="studio-blueprint-svg" role="img" aria-label="Mockups and Packaging parametric dieline schematic">
        <title>Mockups and Packaging parametric dieline schematic</title>
        <BlueprintGrid />
        <text x="26" y="30" className="bp-label">PARAMETRIC DIELINE · MM</text>
        <text x="374" y="30" textAnchor="end" className="bp-label bp-label--violet">REAL-TIME 3D</text>
        <path d="M200 38 L286 82 L200 126 L114 82 Z" fill="rgba(124,58,237,0.2)" stroke="var(--violet-bright)" strokeWidth="1.4" />
        <path d="M114 82 L200 126 L200 222 L114 178 Z" fill="rgba(124,58,237,0.07)" stroke="var(--violet-bright)" strokeWidth="1.4" />
        <path d="M200 126 L286 82 L286 178 L200 222 Z" fill="rgba(255,255,255,0.025)" stroke="var(--violet-bright)" strokeWidth="1.4" />
        <path d="M200 126 L200 222" className="bp-line--violet" strokeDasharray="3 4" />
        <path d="M114 82 L200 126 L286 82" fill="none" stroke="rgba(244,244,245,0.35)" strokeDasharray="2 4" />
        <line x1="114" y1="246" x2="286" y2="246" className="bp-line--dim" />
        <line x1="114" y1="240" x2="114" y2="252" className="bp-line--dim" />
        <line x1="286" y1="240" x2="286" y2="252" className="bp-line--dim" />
        <text x="200" y="262" textAnchor="middle" className="bp-label bp-label--tiny">142.0 MM</text>
        <line x1="312" y1="82" x2="312" y2="178" className="bp-line--dim" />
        <line x1="306" y1="82" x2="318" y2="82" className="bp-line--dim" />
        <line x1="306" y1="178" x2="318" y2="178" className="bp-line--dim" />
        <text x="330" y="134" className="bp-label bp-label--tiny">96.0</text>
        <g opacity="0.95">
          <BlueprintMark x={138} y={112} scale={0.32} tone="light" />
          <rect x="140" y="156" width="42" height="5" rx="2.5" fill="rgba(244,244,245,0.42)" />
          <rect x="140" y="166" width="28" height="4" rx="2" fill="rgba(244,244,245,0.2)" />
        </g>
        <circle cx="220" cy="160" r="10" fill="var(--violet-bright)" opacity="0.85" />
        <circle cx="220" cy="160" r="3.5" fill="#F4F4F5" />
        <path d="M76 82 H114 M286 82 H324" className="bp-line--dim" strokeDasharray="2 4" />
      </svg>
    );
  }

  if (studio === "web") {
    return (
      <svg viewBox="0 0 400 280" className="studio-blueprint-svg" role="img" aria-label="Web Studio responsive brand deployment schematic">
        <title>Web Studio responsive brand deployment schematic</title>
        <BlueprintGrid />
        <rect x="36" y="26" width="328" height="190" rx="10" fill="#0C0C10" stroke="rgba(255,255,255,0.16)" />
        <path d="M36 48 H364" stroke="rgba(255,255,255,0.1)" />
        <circle cx="52" cy="37" r="3" fill="var(--violet-bright)" />
        <circle cx="63" cy="37" r="3" fill="rgba(255,255,255,0.25)" />
        <circle cx="74" cy="37" r="3" fill="rgba(255,255,255,0.25)" />
        <rect x="94" y="33" width="140" height="8" rx="4" fill="rgba(255,255,255,0.08)" />
        <rect x="56" y="72" width="40" height="6" rx="3" fill="rgba(168,85,247,0.75)" />
        <rect x="56" y="88" width="130" height="13" rx="4" fill="rgba(244,244,245,0.75)" />
        <rect x="56" y="108" width="94" height="13" rx="4" fill="rgba(244,244,245,0.4)" />
        <rect x="56" y="134" width="104" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
        <rect x="56" y="144" width="80" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
        <rect x="56" y="164" width="58" height="20" rx="10" fill="var(--violet)" />
        <rect x="68" y="172" width="34" height="4" rx="2" fill="#F4F4F5" />
        <rect x="214" y="66" width="128" height="124" rx="10" fill="#14141B" stroke="rgba(255,255,255,0.14)" />
        <circle cx="320" cy="84" r="13" fill="var(--violet-bright)" opacity="0.75" />
        <BlueprintMark x={232} y={92} scale={0.48} />
        <rect x="232" y="158" width="82" height="5" rx="2.5" fill="rgba(255,255,255,0.26)" />
        <rect x="232" y="168" width="54" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
        {/* tablet + phone */}
        <rect x="246" y="176" width="104" height="76" rx="9" fill="#0B0B0F" stroke="rgba(255,255,255,0.24)" />
        <rect x="256" y="188" width="42" height="6" rx="3" fill="rgba(244,244,245,0.6)" />
        <rect x="256" y="200" width="30" height="4" rx="2" fill="rgba(255,255,255,0.2)" />
        <rect x="308" y="188" width="32" height="34" rx="5" fill="rgba(124,58,237,0.32)" />
        <rect x="50" y="186" width="58" height="78" rx="10" fill="#0B0B0F" stroke="rgba(255,255,255,0.3)" />
        <rect x="72" y="192" width="14" height="3" rx="1.5" fill="rgba(255,255,255,0.25)" />
        <rect x="60" y="204" width="38" height="6" rx="3" fill="rgba(244,244,245,0.6)" />
        <rect x="60" y="216" width="26" height="4" rx="2" fill="rgba(255,255,255,0.2)" />
        <rect x="60" y="228" width="38" height="24" rx="5" fill="rgba(124,58,237,0.35)" />
        <text x="364" y="270" textAnchor="end" className="bp-label bp-label--violet">1440 · 768 · 390</text>
        <text x="36" y="270" className="bp-label">BRAND TOKENS → LIVE PREVIEW</text>
      </svg>
    );
  }

  if (studio === "iconography") {
    const sizes = [
      { y: 38, size: 34, label: "512" },
      { y: 92, size: 24, label: "256" },
      { y: 146, size: 16, label: "128" },
      { y: 200, size: 10, label: "32" },
    ];
    return (
      <svg viewBox="0 0 400 280" className="studio-blueprint-svg" role="img" aria-label="Brand Iconography four-size folder schematic">
        <title>Brand Iconography four-size folder schematic</title>
        <BlueprintGrid />
        <text x="26" y="28" className="bp-label">BRANDED HANDOVER FOLDER</text>
        <g transform="translate(42 64)">
          <path d="M0 26c0-11 9-20 20-20h41c6 0 11 2 15 6l10 11h68c11 0 20 9 20 20v108c0 11-9 20-20 20H20c-11 0-20-9-20-20V26z" fill="rgba(124,58,237,0.42)" stroke="var(--violet-bright)" strokeWidth="1.5" />
          <path d="M0 50c0-7 6-13 13-13h151c7 0 13 6 13 13v84c0 11-9 20-20 20H20c-11 0-20-9-20-20V50z" fill="rgba(168,85,247,0.36)" stroke="var(--violet-bright)" strokeWidth="1.5" />
          <BlueprintMark x={34} y={62} scale={0.8} tone="light" />
          <rect x="16" y="52" width="142" height="2" rx="1" fill="rgba(255,255,255,0.24)" />
        </g>
        <text x="60" y="258" className="bp-label bp-label--violet">MASTER · 512 → 32 PX</text>
        {sizes.map((item) => (
          <g key={item.label}>
            <rect x="236" y={item.y} width="138" height="46" rx="7" fill="#121217" stroke="rgba(255,255,255,0.1)" />
            <g transform={`translate(250 ${item.y + 23 - item.size * 0.52}) scale(${item.size / 120})`}>
              <path d="M14 28c0-6.6 5.4-12 12-12h24.5c3.4 0 6.6 1.4 9 4l6.2 6.4H94c6.6 0 12 5.4 12 12V92c0 6.6-5.4 12-12 12H26c-6.6 0-12-5.4-12-12V28z" fill="rgba(124,58,237,0.55)" stroke="var(--violet-bright)" strokeWidth="2.5" />
              <g fill="#F4F4F5">
                <path d="M13 18 L37 18 L62 88 L62 104 L48 104 Z" />
                <path d="M107 18 L83 18 L58 88 L58 104 L72 104 Z" />
              </g>
            </g>
            <text x="316" y={item.y + 27} className="bp-label bp-label--light">{item.label} × {item.label}</text>
            <text x="316" y={item.y + 37} className="bp-label bp-label--tiny">OS ICON</text>
          </g>
        ))}
      </svg>
    );
  }

  // export
  return (
    <svg viewBox="0 0 400 280" className="studio-blueprint-svg" role="img" aria-label="Universal Export and Handover directory schematic">
      <title>Universal Export and Handover directory schematic</title>
      <BlueprintGrid />
      <text x="26" y="28" className="bp-label">BATCH EXPORT → NATIVE FOLDERS</text>
      <rect x="26" y="44" width="150" height="32" rx="7" fill="rgba(124,58,237,0.18)" stroke="rgba(168,85,247,0.6)" />
      <path d="M40 53h12l4 5h8" fill="none" stroke="var(--violet-bright)" strokeWidth="1.5" strokeLinejoin="round" />
      <text x="72" y="64" className="bp-label bp-label--light">vela-os-tree/</text>
      <path d="M42 76 V232 M42 100 H60 M42 128 H60 M42 156 H60 M42 184 H60 M42 212 H60" className="bp-line bp-line--violet" fill="none" />
      {[
        { y: 100, label: "01_vectors_img" },
        { y: 128, label: "02_video_gif_sfx" },
        { y: 156, label: "03_brand_folders" },
        { y: 184, label: "04_ops_contracts" },
        { y: 212, label: "05_finance_docs" },
      ].map((row) => (
        <g key={row.label}>
          <rect x="66" y={row.y - 10} width="116" height="22" rx="5" fill="#121217" stroke="rgba(255,255,255,0.09)" />
          <path d={`M76 ${row.y - 3}h8l3 4h6`} fill="none" stroke="rgba(244,244,245,0.45)" strokeWidth="1.3" strokeLinejoin="round" />
          <text x="98" y={row.y + 3} className="bp-label bp-label--tiny">{row.label}</text>
        </g>
      ))}
      <rect x="218" y="50" width="156" height="178" rx="10" fill="#0F0F14" stroke="rgba(255,255,255,0.14)" />
      <text x="232" y="72" className="bp-label bp-label--light">manifest.json</text>
      <text x="232" y="84" className="bp-label bp-label--tiny">PROVENANCE · VALIDATION</text>
      {[106, 130, 154, 178].map((y, index) => (
        <g key={y}>
          <circle cx="240" cy={y} r="7" fill="rgba(16,185,129,0.16)" stroke="var(--emerald)" strokeWidth="1" />
          <path d={`M236.5 ${y} l2.4 2.5 l4.5 -5`} fill="none" stroke="var(--emerald)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="256" y={y - 2.5} width={index === 0 ? 78 : index === 1 ? 94 : index === 2 ? 68 : 86} height="5" rx="2.5" fill="rgba(255,255,255,0.24)" />
          <rect x="256" y={y + 6} width={index === 0 ? 46 : 58} height="3.5" rx="1.7" fill="rgba(255,255,255,0.1)" />
        </g>
      ))}
      <rect x="232" y="200" width="82" height="18" rx="9" fill="rgba(16,185,129,0.14)" stroke="rgba(16,185,129,0.5)" />
      <text x="273" y="212" textAnchor="middle" className="bp-label bp-label--emerald">7 / 7 CHECKS</text>
      <text x="26" y="262" className="bp-label bp-label--violet">MULTI-FORMAT · CUSTOM DIMENSIONS · NATIVE FOLDERS</text>
    </svg>
  );
}

export function StudioShowcase() {
  const [activeId, setActiveId] = useState<StudioId>("motion");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = studios.find((studio) => studio.id === activeId) ?? studios[0];
  if (!active) return null;
  const ActiveIcon = studioIcons[active.id];

  const selectStudio = (id: StudioId) => {
    setActiveId(id);
    tabRefs.current[id]?.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: "smooth",
    });
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % studios.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + studios.length) % studios.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = studios.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    const next = studios[nextIndex];
    if (!next) return;
    selectStudio(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <div className="studio-showcase">
      <div className="studio-tabs" role="tablist" aria-label="BrandOS studios" aria-orientation="vertical">
        {studios.map((studio, index) => {
          const Icon = studioIcons[studio.id];
          const selected = studio.id === activeId;
          return (
            <button
              key={studio.id}
              ref={(node) => {
                tabRefs.current[studio.id] = node;
              }}
              id={`studio-tab-${studio.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="studio-panel"
              tabIndex={selected ? 0 : -1}
              className={cn("studio-tab", selected && "is-active")}
              onClick={() => selectStudio(studio.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className="studio-tab-index mono">{studio.index}</span>
              <span className="studio-tab-icon" aria-hidden>
                <Icon size={17} strokeWidth={1.7} />
              </span>
              <span className="studio-tab-text">
                <span className="studio-tab-name">{studio.shortName}</span>
                <span className="studio-tab-tag mono">{studio.tag}</span>
              </span>
              <span className="studio-tab-dot" aria-hidden />
            </button>
          );
        })}
      </div>

      <div
        id="studio-panel"
        role="tabpanel"
        aria-labelledby={`studio-tab-${active.id}`}
        className="studio-panel"
      >
        <div className="studio-panel-top mono">
          <span>
            Studio {active.index} / {active.tag}
          </span>
          <span className="studio-panel-status">
            <span className="dot dot--emerald" aria-hidden />
            {active.statusLabel}
          </span>
        </div>

        <div className="studio-panel-body" key={active.id}>
          <div className="studio-panel-copy">
            <div className="studio-panel-title">
              <span className="studio-panel-icon" aria-hidden>
                <ActiveIcon size={20} strokeWidth={1.7} />
              </span>
              <h3>{active.name}</h3>
            </div>
            <p className="studio-panel-summary">{active.summary}</p>
            <ul className="studio-highlights">
              {active.highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={15} aria-hidden />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="studio-panel-foot">
              <span className="mono">{active.feeds}</span>
              <Link href="/demo" className="text-link">
                Open concept demo
                <ArrowUpRight size={15} aria-hidden />
              </Link>
            </div>
          </div>

          <div className="studio-blueprint">
            <div className="studio-blueprint-bar mono">
              <span>Capability blueprint</span>
              <span>Not a screenshot · concept demo at /demo</span>
            </div>
            <StudioBlueprint studio={active.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
