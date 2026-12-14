export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebrandos.tech"
).replace(/\/+$/, "");

export const siteConfig = {
  name: "BrandOS",
  legalName: "Fullstack Brand LLC",
  domain: "theBrandOS.tech",
  url: SITE_URL,
  email: "contact@fullstackbrand.co",
  title: "BrandOS — A Brand Is a System, Not a Folder of Disconnected Files",
  description:
    "BrandOS is a local-first brand operating system built in Rust, Tauri and React. Seven connected studios, one shared Brand Universe, and a working Windows Pre-Alpha Prototype you can download.",
  shortDescription:
    "The local-first brand operating system. Seven connected studios, one shared Brand Universe.",
  releaseChannel: "Pre-Alpha Prototype · Active Development",
} as const;

export interface NavLink {
  label: string;
  href: string;
  live?: boolean;
}

export const navLinks: NavLink[] = [
  { label: "Studios", href: "/#studios" },
  { label: "AI Vision", href: "/#ai-vision" },
  { label: "Architecture", href: "/architecture" },
  { label: "Live Demo", href: "/demo", live: true },
  { label: "Changelog", href: "/changelog" },
];

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Download Pre-Alpha", href: "/download" },
      { label: "Live Handover Portal", href: "/demo" },
      { label: "Engineering Architecture", href: "/architecture" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Seven Studios", href: "/#studios" },
      { label: "AI & Voice Vision", href: "/#ai-vision" },
      { label: "Build Status", href: "/#status" },
      { label: "Founder & Updates", href: "/#updates" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Security", href: "/security" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Contact Founder", href: "mailto:contact@fullstackbrand.co" },
    ],
  },
] as const;
