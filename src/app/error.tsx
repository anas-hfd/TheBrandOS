"use client";

import { ArrowUpRight, Home, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import "@/styles/pages.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="error-page">
      <div className="container error-inner">
        <div className="error-mark">
          <span className="mono">SYSTEM / RECOVERABLE</span>
        </div>
        <p className="hero-pill">
          <span className="dot dot--amber" aria-hidden />
          Something broke in the studio
        </p>
        <h1>
          That was not part of the plan. <span className="title-em">Try again.</span>
        </h1>
        <p className="error-copy">
          An unexpected error interrupted this page. Nothing you entered was lost by navigating
          away. Retry the render, or head back to the product home.
        </p>
        <div className="error-actions">
          <button type="button" className="btn btn--primary" onClick={reset}>
            <RotateCcw size={16} aria-hidden />
            Try again
          </button>
          <Link href="/" className="btn btn--outline">
            <Home size={16} aria-hidden />
            Back to home
          </Link>
          <Link href="/demo" className="btn btn--ghost">
            Concept demo
            <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
        {error.digest ? (
          <p className="error-digest mono">Reference: {error.digest}</p>
        ) : null}
      </div>
    </section>
  );
}
