"use client";

import { useId } from "react";

const VELA_ARM_PATHS = (
  <>
    <path d="M13 18 L37 18 L62 88 L62 104 L48 104 Z" />
    <path d="M107 18 L83 18 L58 88 L58 104 L72 104 Z" />
  </>
);

interface VelaMarkProps {
  size?: number;
  tone?: "light" | "ink";
  signal?: string;
  className?: string;
  decorative?: boolean;
}

export function VelaMark({
  size = 48,
  tone = "ink",
  signal = "#FF5C35",
  className,
  decorative = true,
}: VelaMarkProps) {
  const armColor = tone === "light" ? "#F4EFE7" : "#111315";
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Vela"}
      aria-hidden={decorative ? true : undefined}
    >
      <g fill={armColor}>{VELA_ARM_PATHS}</g>
      <circle cx="60" cy="31" r="7.5" fill={signal} />
    </svg>
  );
}

export function VelaAppIcon({ size = 64, className }: { size?: number; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const bgId = `vela-app-bg-${uid}`;
  const glowId = `vela-app-glow-${uid}`;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#202026" />
          <stop offset="1" stopColor="#0D0E11" />
        </linearGradient>
        <radialGradient id={glowId} cx="0.78" cy="0.16" r="0.7">
          <stop offset="0" stopColor="#FF5C35" stopOpacity="0.3" />
          <stop offset="1" stopColor="#FF5C35" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="512" height="512" rx="116" fill={`url(#${bgId})`} />
      <rect width="512" height="512" rx="116" fill={`url(#${glowId})`} />
      <rect x="10" y="10" width="492" height="492" rx="106" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="4" />
      <g transform="translate(100 104) scale(2.6)" fill="#F4EFE7">
        {VELA_ARM_PATHS}
      </g>
      <circle cx="256" cy="184.6" r="19.5" fill="#FF5C35" />
    </svg>
  );
}

export function FolderIcon({ size = 96, className }: { size?: number; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const backId = `vela-folder-back-${uid}`;
  const frontId = `vela-folder-front-${uid}`;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={backId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F05028" />
          <stop offset="1" stopColor="#CB3B17" />
        </linearGradient>
        <linearGradient id={frontId} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#FF7048" />
          <stop offset="0.55" stopColor="#FF5C35" />
          <stop offset="1" stopColor="#EC4720" />
        </linearGradient>
      </defs>
      <g transform="scale(4.266667)">
        <path
          d="M14 28c0-6.6 5.4-12 12-12h24.5c3.4 0 6.6 1.4 9 4l6.2 6.4H94c6.6 0 12 5.4 12 12V92c0 6.6-5.4 12-12 12H26c-6.6 0-12-5.4-12-12V28z"
          fill={`url(#${backId})`}
        />
        <path
          d="M14 42c0-4.4 3.6-8 8-8h76c4.4 0 8 3.6 8 8V92c0 6.6-5.4 12-12 12H26c-6.6 0-12-5.4-12-12V42z"
          fill={`url(#${frontId})`}
        />
        <path d="M22 42.5h76" stroke="#FFD9CC" strokeOpacity="0.48" strokeWidth="1.6" strokeLinecap="round" />
        <g transform="translate(32 41) scale(0.45)">
          <g fill="#111315">{VELA_ARM_PATHS}</g>
          <circle cx="60" cy="31" r="7.5" fill="#F4EFE7" />
        </g>
      </g>
    </svg>
  );
}
