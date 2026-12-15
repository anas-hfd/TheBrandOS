import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How BrandOS and Fullstack Brand LLC handle the limited information this website collects: build-update emails, hashed rate-limit keys and anonymous download counts.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy policy"
      title={
        <>
          Fewer data points. <span className="title-em">Clear answers.</span>
        </>
      }
      updated="December 14, 2026"
      lead="This policy explains what theBrandOS.tech collects, why, and the choices you have. The short version: we collect almost nothing, we do not sell it, and there are no advertising trackers on this site."
      sections={[
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <>
              <p>
                BrandOS is a product of Fullstack Brand LLC (&quot;BrandOS&quot;, &quot;we&quot;,
                &quot;us&quot;). This policy applies to the website at{" "}
                <strong>theBrandOS.tech</strong> and the build-update signup and demo features
                offered on it. Questions or requests can be sent to{" "}
                <a href="mailto:contact@fullstackbrand.co">contact@fullstackbrand.co</a>.
              </p>
            </>
          ),
        },
        {
          id: "what-we-collect",
          title: "What we collect",
          body: (
            <>
              <p>We aim to collect only what the site needs to function and improve:</p>
              <ul>
                <li>
                  <strong>Build-update signup:</strong> the email address you enter and the role
                  you select (for example founder, designer, developer, investor or other). We use
                  this only to send the updates you asked for and to understand who is following
                  the build.
                </li>
                <li>
                  <strong>Security and rate limiting:</strong> when you submit the signup form,
                  our server derives a keyed, one-way hash from your network address and a private
                  server secret. We store that hash with a short-lived request count to stop abuse.
                  We do not store your raw IP address in the application database.
                </li>
                <li>
                  <strong>Download counts:</strong> when a release artifact is downloaded, we
                  record the artifact id, release version and time. These records contain no IP
                  address, user agent or account identifier.
                </li>
                <li>
                  <strong>Server logs:</strong> like most websites, our hosting infrastructure may
                  process standard request logs (such as IP address, time and requested URL) for
                  security and reliability. Those logs are controlled by our hosting provider and
                  are not combined with signup data by us.
                </li>
              </ul>
              <p>
                We do not ask for an account, payment details, wallet information, phone number or
                sensitive personal information on this site.
              </p>
            </>
          ),
        },
        {
          id: "how-we-use-it",
          title: "How we use information",
          body: (
            <>
              <ul>
                <li>To send the BrandOS build updates you requested and manage that list.</li>
                <li>To protect the site against spam, abuse and denial-of-service attempts.</li>
                <li>To understand in aggregate whether download and demo surfaces work.</li>
                <li>To meet legal obligations and enforce our terms where necessary.</li>
              </ul>
              <p>
                We do not sell personal information, share it with advertisers, or use your email
                address for third-party marketing. We may use service providers (for example
                hosting and infrastructure) that process data on our instructions.
              </p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and analytics",
          body: (
            <>
              <p>
                This site does not set advertising or tracking cookies and loads no third-party
                analytics or ad scripts. The interactive demo runs in your browser; actions such
                as playing the motion preview or synthesizing the sonic motif happen locally and
                are not sent to us.
              </p>
              <p>
                We may review privacy-conscious, aggregate server-side metrics (for example
                anonymous download counts). If we add a privacy-friendly analytics tool in the
                future, we will update this policy before it goes live.
              </p>
            </>
          ),
        },
        {
          id: "retention",
          title: "How long we keep it",
          body: (
            <>
              <ul>
                <li>Signup email and role: until you unsubscribe or ask us to delete them.</li>
                <li>Rate-limit keys and counters: expire automatically after the rate-limit window.</li>
                <li>Anonymous download events: retained for aggregate reporting.</li>
                <li>Hosting logs: retained according to our hosting provider&apos;s settings.</li>
              </ul>
            </>
          ),
        },
        {
          id: "security",
          title: "How we protect it",
          body: (
            <>
              <p>
                The site is served over HTTPS with strict security headers and a nonce-based
                Content Security Policy. Signup submissions are validated, origin-checked and
                rate-limited, and stored in an access-controlled Cloudflare D1 (SQLite) database. Network
                identifiers used for rate limiting are keyed hashes, not raw addresses. Read more
                on the <Link href="/security">security page</Link>.
              </p>
              <p>
                No method of transmission or storage is completely secure, so we cannot promise
                absolute security. We keep the amount of data we hold small to reduce risk.
              </p>
            </>
          ),
        },
        {
          id: "your-choices",
          title: "Your rights and choices",
          body: (
            <>
              <p>
                You can unsubscribe from build updates at any time by using the unsubscribe link
                in an email (when emails are sent) or by emailing{" "}
                <a href="mailto:contact@fullstackbrand.co">contact@fullstackbrand.co</a>. You may
                also ask us to confirm, correct or delete the signup information associated with
                your email address. Depending on where you live, you may have additional rights
                under applicable data-protection laws; we will honor applicable requests.
              </p>
              <p>
                Children under 16 should not submit the signup form. The Pre-Alpha Prototype and
                the site are intended for professional audiences.
              </p>
            </>
          ),
        },
        {
          id: "changes-contact",
          title: "Changes and contact",
          body: (
            <>
              <p>
                We may update this policy as the product and site evolve. Material changes will be
                reflected by the &quot;Last updated&quot; date above. Questions about privacy can
                be sent to <a href="mailto:contact@fullstackbrand.co">contact@fullstackbrand.co</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
