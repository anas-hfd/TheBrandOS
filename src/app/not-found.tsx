import { ArrowUpRight, Home } from "lucide-react";
import Link from "next/link";

import { BrandMark } from "@/components/site/BrandMark";

import "@/styles/pages.css";

export default function NotFound() {
  return (
    <section className="error-page">
      <div className="container error-inner">
        <div className="error-mark">
          <BrandMark size={38} />
          <span className="mono">ERROR / 404</span>
        </div>
        <p className="hero-pill">
          <span className="dot dot--amber" aria-hidden />
          This route is not in the Brand Universe
        </p>
        <h1>
          Nothing linked here. <span className="title-em">Yet.</span>
        </h1>
        <p className="error-copy">
          The page you were looking for does not exist or has moved. The live handover portal and
          the Windows Pre-Alpha Prototype are still one click away.
        </p>
        <div className="error-actions">
          <Link href="/" className="btn btn--primary">
            <Home size={16} aria-hidden />
            Back to the home page
          </Link>
          <Link href="/demo" className="btn btn--outline">
            Open live handover portal
            <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
