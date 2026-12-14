import {
  DEMO_BRAND,
  DEMO_MOTION_DURATION_MS,
  demoAssetSlugs,
  demoFolderSizes,
  demoHandoverFiles,
  demoSonicNotes,
  type DemoAssetSlug,
} from "@/content/demo";
import { getDemoGraphPayload, validateDemoGraph } from "@/lib/demo-graph";

const VELA_ARMS =
  '<path d="M13 18 L37 18 L62 88 L62 104 L48 104 Z"/><path d="M107 18 L83 18 L58 88 L58 104 L72 104 Z"/>';

function symbolSvg(options: { ink?: string; signal?: string; size?: number; title?: string } = {}): string {
  const { ink = "#111315", signal = "#FF5C35", size = 120, title = "Vela symbol" } = options;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${size}" height="${size}" role="img" aria-label="${title}">
  <title>${title}</title>
  <g fill="${ink}">${VELA_ARMS}</g>
  <circle cx="60" cy="31" r="7.5" fill="${signal}"/>
</svg>
`;
}

function appIconSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="Vela app icon">
  <title>Vela app icon</title>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#202026"/>
      <stop offset="1" stop-color="#0D0E11"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.78" cy="0.16" r="0.7">
      <stop offset="0" stop-color="#FF5C35" stop-opacity="0.3"/>
      <stop offset="1" stop-color="#FF5C35" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="512" height="512" rx="116" fill="url(#bg)"/>
  <rect width="512" height="512" rx="116" fill="url(#glow)"/>
  <rect x="10" y="10" width="492" height="492" rx="106" fill="none" stroke="#FFFFFF" stroke-opacity="0.1" stroke-width="4"/>
  <g transform="translate(100 104) scale(2.6)" fill="#F4EFE7">${VELA_ARMS}</g>
  <circle cx="256" cy="184.6" r="19.5" fill="#FF5C35"/>
</svg>
`;
}

function wordmarkSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 120" width="320" height="120" role="img" aria-label="Vela wordmark">
  <title>Vela wordmark</title>
  <g transform="translate(10 12) scale(0.8)">
    <g fill="#111315">${VELA_ARMS}</g>
    <circle cx="60" cy="31" r="7.5" fill="#FF5C35"/>
  </g>
  <text x="118" y="86" font-family="'Geist', 'Helvetica Neue', Arial, sans-serif" font-size="92" font-weight="600" letter-spacing="-4" fill="#111315">vela</text>
</svg>
`;
}

function folderSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="Vela branded folder">
  <title>Vela branded OS folder</title>
  <defs>
    <linearGradient id="folderBack" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F05028"/>
      <stop offset="1" stop-color="#CB3B17"/>
    </linearGradient>
    <linearGradient id="folderFront" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#FF7048"/>
      <stop offset="0.55" stop-color="#FF5C35"/>
      <stop offset="1" stop-color="#EC4720"/>
    </linearGradient>
  </defs>
  <g transform="scale(4.266667)">
    <path d="M14 28c0-6.6 5.4-12 12-12h24.5c3.4 0 6.6 1.4 9 4l6.2 6.4H94c6.6 0 12 5.4 12 12V92c0 6.6-5.4 12-12 12H26c-6.6 0-12-5.4-12-12V28z" fill="url(#folderBack)"/>
    <path d="M14 42c0-4.4 3.6-8 8-8h76c4.4 0 8 3.6 8 8V92c0 6.6-5.4 12-12 12H26c-6.6 0-12-5.4-12-12V42z" fill="url(#folderFront)"/>
    <path d="M22 42.5h76" stroke="#FFD9CC" stroke-opacity="0.48" stroke-width="1.6" stroke-linecap="round"/>
    <g transform="translate(32 41) scale(0.45)">
      <g fill="#111315">${VELA_ARMS}</g>
      <circle cx="60" cy="31" r="7.5" fill="#F4EFE7"/>
    </g>
  </g>
</svg>
`;
}

function tokensJson(): string {
  return `${JSON.stringify(
    {
      $schema: "brandos.demo/tokens/v1",
      brand: DEMO_BRAND.name,
      colors: Object.fromEntries(DEMO_BRAND.colors.map((color) => [color.name.toLowerCase(), color.hex])),
      typography: DEMO_BRAND.typography,
      timebase: {
        motionRevealMs: DEMO_MOTION_DURATION_MS,
        sonicMotifMs: DEMO_MOTION_DURATION_MS,
      },
      motion: {
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        notes: demoSonicNotes,
      },
      folderSizes: [...demoFolderSizes],
    },
    null,
    2,
  )}\n`;
}

function handoverManifestJson(servedAt: string): string {
  const graph = getDemoGraphPayload();
  const validation = validateDemoGraph();
  return `${JSON.stringify(
    {
      schema: "brandos.handover-manifest/v1",
      sample: true,
      exportLabel: DEMO_BRAND.exportLabel,
      generatedAt: servedAt,
      brand: {
        name: DEMO_BRAND.name,
        descriptor: DEMO_BRAND.descriptor,
        colors: DEMO_BRAND.colors,
        typography: DEMO_BRAND.typography,
      },
      graph: {
        nodes: graph.nodes.map((node) => ({
          id: node.id,
          label: node.label,
          studio: node.studioLabel,
          kind: node.kind,
          status: node.status,
          ref: node.ref,
          format: node.format,
        })),
        edges: graph.edges,
      },
      validation,
      assets: demoHandoverFiles.map((file) => ({
        group: file.group,
        slug: file.slug,
        filename: file.name,
        label: file.label,
        meta: file.meta,
        href: `/api/demo/assets/${file.slug}`,
      })),
      note: "Vela is a fictional demo brand. Motion, sound, folder and graph previews are recreated natively in the browser for this live handover demo.",
    },
    null,
    2,
  )}\n`;
}

export interface DemoAssetDefinition {
  slug: DemoAssetSlug;
  filename: string;
  contentType: string;
  description: string;
  build: (context: { servedAt: string }) => string;
}

const registry: Record<DemoAssetSlug, DemoAssetDefinition> = {
  symbol: {
    slug: "symbol",
    filename: "vela-symbol.svg",
    contentType: "image/svg+xml; charset=utf-8",
    description: "Vela vector symbol master",
    build: () => symbolSvg(),
  },
  wordmark: {
    slug: "wordmark",
    filename: "vela-wordmark.svg",
    contentType: "image/svg+xml; charset=utf-8",
    description: "Vela horizontal lockup",
    build: () => wordmarkSvg(),
  },
  "app-icon": {
    slug: "app-icon",
    filename: "vela-app-icon.svg",
    contentType: "image/svg+xml; charset=utf-8",
    description: "Vela rounded-square app icon",
    build: () => appIconSvg(),
  },
  folder: {
    slug: "folder",
    filename: "vela-folder-512.svg",
    contentType: "image/svg+xml; charset=utf-8",
    description: "Vela branded folder master",
    build: () => folderSvg(),
  },
  tokens: {
    slug: "tokens",
    filename: "vela-tokens.json",
    contentType: "application/json; charset=utf-8",
    description: "Vela design tokens",
    build: () => tokensJson(),
  },
  manifest: {
    slug: "manifest",
    filename: "vela-handover-manifest.json",
    contentType: "application/json; charset=utf-8",
    description: "Vela handover manifest",
    build: ({ servedAt }) => handoverManifestJson(servedAt),
  },
};

export function isDemoAssetSlug(value: string): value is DemoAssetSlug {
  return (demoAssetSlugs as readonly string[]).includes(value);
}

export function getDemoAsset(slug: string): DemoAssetDefinition | null {
  if (!isDemoAssetSlug(slug)) return null;
  return registry[slug];
}
