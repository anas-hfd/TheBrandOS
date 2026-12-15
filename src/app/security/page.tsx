import { CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Security",
  description:
    "Security posture of theBrandOS.tech and the BrandOS Pre-Alpha Prototype: nonce-based CSP, origin checks, rate limiting, hashed identifiers, artifact allowlisting and responsible disclosure.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return (
    <LegalPage
      eyebrow="Security"
      title={
        <>
          Narrow trust boundaries. <span className="title-em">Verified outputs.</span>
        </>
      }
      updated="December 14, 2026"
      lead="Security is part of the build, not a badge added later. This page summarizes the controls on theBrandOS.tech and how to report a vulnerability responsibly."
      sections={[
        {
          id: "reporting",
          title: "Report a vulnerability",
          body: (
            <>
              <p>
                Found something that looks wrong? Email{" "}
                <a href="mailto:contact@fullstackbrand.co">contact@fullstackbrand.co</a> with the
                subject line <strong>&quot;Security — BrandOS&quot;</strong>. Include the affected
                URL or build version, reproduction steps, and the impact you believe it has.
              </p>
              <ul>
                <li>
                  Please do not include other people&apos;s personal data, secrets or access
                  tokens in your report; redact what is not needed.
                </li>
                <li>
                  Give us a reasonable opportunity to investigate and fix the issue before
                  disclosing it publicly.
                </li>
                <li>
                  We welcome good-faith research that respects privacy, avoids service disruption
                  and does not access data that is not yours. We will not pursue action against
                  research conducted in that spirit.
                </li>
                <li>
                  Do not test third-party services, perform social engineering, or run
                  denial-of-service or automated high-volume scans.
                </li>
              </ul>
              <p>
                A machine-readable disclosure record is available at{" "}
                <code>/.well-known/security.txt</code>. There is currently no paid bug-bounty
                program.
              </p>
            </>
          ),
        },
        {
          id: "site-controls",
          title: "Controls on theBrandOS.tech",
          body: (
            <>
              <ul className="security-check-list">
                <li>
                  <CheckCircle2 size={16} aria-hidden />
                  <span>
                    <strong>Strict transport and headers:</strong> HTTPS, HSTS in production,
                    frame denial, nosniff, strict referrer policy, cross-origin opener and
                    resource policies, and a locked-down Permissions-Policy.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden />
                  <span>
                    <strong>Nonce-based Content Security Policy:</strong> scripts require a
                    per-request nonce with <code>strict-dynamic</code>. No third-party scripts,
                    ad tech or trackers are loaded.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden />
                  <span>
                    <strong>Origin-checked state changes:</strong> the signup API rejects
                    cross-site and missing-origin requests and enforces JSON content type and a
                    small body limit.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden />
                  <span>
                    <strong>Validated input:</strong> requests are parsed against a strict schema
                    (email format and length, fixed role allowlist, explicit consent) and written
                    using parameterized Cloudflare D1 / SQLite statements.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden />
                  <span>
                    <strong>Rate limiting with privacy:</strong> signups are limited per network
                    fingerprint using a keyed HMAC hash. Raw IP addresses are not stored.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden />
                  <span>
                    <strong>Allowlisted downloads:</strong> release files and demo assets are
                    served only by validated ids. Paths are resolved inside fixed directories,
                    never from user input. API responses and downloads are <code>no-store</code>.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden />
                  <span>
                    <strong>Honeypot and silent duplicate handling:</strong> automated signups are
                    filtered, and the API never confirms whether an email is already on the list.
                  </span>
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "release-integrity",
          title: "Release integrity",
          body: (
            <>
              <p>
                The download page shows the SHA-256 hash and byte size computed from the actual
                file served by this deployment. Hashes are not hard-coded marketing copy: they
                change when the artifact changes. Always compare the hash after downloading and
                only use <code>theBrandOS.tech/download</code>.
              </p>
              <p>
                If Windows SmartScreen warns about an unsigned Pre-Alpha installer, verify the
                SHA-256 first and make your own decision about running it. Code signing status is
                stated plainly on the download page and in the release manifest.
              </p>
            </>
          ),
        },
        {
          id: "pre-alpha-posture",
          title: "BrandOS Desktop Pre-Alpha posture",
          body: (
            <>
              <p>
                BrandOS is local-first: your <code>.brandos</code> projects remain on your
                machine. The desktop architecture keeps raw media bytes out of UI state, resolves
                assets through the security-hardened <code>brandos://</code> protocol, and
                projects canonical entities rather than arbitrary filesystem paths.
              </p>
              <p>
                BrandOS is currently in active early development (pre-Alpha). Security hardening is
                an ongoing engineering track, not a claim of certification. We describe what is
                implemented and label what is still planned.
              </p>
            </>
          ),
        },
        {
          id: "more",
          title: "Related pages",
          body: (
            <>
              <div className="security-related">
                <Link href="/architecture" className="btn btn--outline btn--sm">
                  <ShieldCheck size={15} aria-hidden />
                  Engineering architecture
                </Link>
                <Link href="/privacy" className="btn btn--outline btn--sm">
                  <Mail size={15} aria-hidden />
                  Privacy policy
                </Link>
              </div>
            </>
          ),
        },
      ]}
    />
  );
}
