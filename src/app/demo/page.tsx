import { GeistSerif } from "geist/font/serif";
import type { Metadata } from "next";

import { DemoPortal } from "@/components/demo/DemoPortal";
import { getDemoGraphPayload } from "@/lib/demo-graph";
import { getReleaseMeta } from "@/lib/release";

import "@/styles/demo.css";

export const metadata: Metadata = {
  title: "Concept Demo",
  description:
    "Inspect a BrandOS concept demo in your browser: Vela sample brand assets, playable motion and sound, native branded OS folders and an interactive dependency graph. No install or login.",
  alternates: { canonical: "/demo" },
  openGraph: {
    type: "website",
    title: "BrandOS Concept Demo — Interactive Portal & Dependency Graph",
    description:
      "Trace a complete brand workflow in your browser: vector assets, motion and sound on one timebase, branded folders and a live dependency graph.",
    url: "/demo",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BrandOS Concept Demo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandOS Concept Demo — Interactive Portal & Dependency Graph",
    description:
      "Trace a complete brand workflow in your browser: vector assets, motion and sound on one timebase, branded folders and a live dependency graph.",
    images: ["/og-image.png"],
  },
};

export default async function DemoPage() {
  const graph = getDemoGraphPayload();
  const release = await getReleaseMeta();

  return (
    <div className={`page demo-page ${GeistSerif.variable}`}>
      <section className="demo-intro">
        <div className="container demo-intro-inner">
          <div className="demo-intro-title">
            <p className="hero-pill">
              <span className="dot dot--emerald" aria-hidden />
              Live interactive output · no install, no login
            </p>
            <h1>
              A real BrandOS handover —{" "}
              <span className="title-em">running in your browser.</span>
            </h1>
          </div>
          <div className="demo-intro-side">
            <p className="page-lead">
              Inspect the fictional Vela sample brand: vector exports, a playable motion and sound
              preview, branded OS folders, and a dependency graph you can trace node by node.
              This is a live, browser-native recreation of BrandOS&apos;s HTML Client Delivery
              Portal output — built so anyone can verify the product without installing Windows.
            </p>
            <div className="demo-intro-chips mono">
              <span>Sample brand · Vela</span>
              <span>
                {graph.counts.nodes} entities · {graph.counts.edges} dependencies
              </span>
              <span>{graph.validation.passed}/{graph.validation.total} checks pass</span>
              <span>6 live downloads</span>
            </div>
          </div>
        </div>
      </section>

      <section className="demo-stage" aria-label="Interactive handover portal">
        <div className="container">
          <DemoPortal initialGraph={graph} version={release.version} />
        </div>
      </section>
    </div>
  );
}
