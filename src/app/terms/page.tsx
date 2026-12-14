import type { Metadata } from "next";

import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for theBrandOS.tech and the BrandOS Desktop Pre-Alpha Prototype: pre-release software, acceptable use, roadmap statements, intellectual property and disclaimers.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms of use"
      title={
        <>
          The ground rules, <span className="title-em">in plain English.</span>
        </>
      }
      updated="December 14, 2026"
      lead="These terms govern your use of theBrandOS.tech and any BrandOS Pre-Alpha Prototype build you download from it. By using the site or downloading a build, you agree to them."
      sections={[
        {
          id: "acceptance",
          title: "Acceptance and eligibility",
          body: (
            <>
              <p>
                By accessing theBrandOS.tech, downloading a BrandOS build or submitting the
                build-update form, you agree to these Terms of Use and our{" "}
                <a href="/privacy">Privacy Policy</a>. If you do not agree, do not use the site or
                the builds. The site is intended for professional audiences; you must be at least
                18 years old (or the age of majority where you live) to download the Pre-Alpha
                Prototype or join the update list.
              </p>
            </>
          ),
        },
        {
          id: "pre-alpha-software",
          title: "Pre-Alpha software and downloads",
          body: (
            <>
              <p>
                BrandOS Desktop is an early pre-Alpha prototype in active development. It is provided
                for evaluation and feedback, may contain bugs, may change without notice, and may not
                be suitable for production or client-critical work. Back up your projects and use
                your own judgment before relying on any output.
              </p>
              <p>
                Your use of a downloaded build is also subject to any license, notice or
                third-party terms included with that build. If a build is distributed without a
                separate license, you may use it for personal evaluation and feedback, and you may
                not redistribute, resell or represent it as your own.
              </p>
              <p>
                Always verify the SHA-256 hash published on the download page before running an
                installer. Only download builds from theBrandOS.tech.
              </p>
            </>
          ),
        },
        {
          id: "acceptable-use",
          title: "Acceptable use",
          body: (
            <>
              <p>You agree not to:</p>
              <ul>
                <li>
                  interfere with, disrupt or overload the site, its APIs or its security features;
                </li>
                <li>
                  submit spam, false information or other people&apos;s email addresses without
                  permission;
                </li>
                <li>
                  attempt to access non-public parts of the service or probe it for vulnerabilities
                  outside a good-faith process described on our <a href="/security">security page</a>;
                </li>
                <li>
                  scrape, mirror or resell the site&apos;s content or demo assets as your own
                  product; or
                </li>
                <li>use the site or builds for unlawful, infringing or harmful purposes.</li>
              </ul>
            </>
          ),
        },
        {
          id: "roadmap",
          title: "Roadmap statements and product claims",
          body: (
            <>
              <p>
                Sections labelled Roadmap, Next Milestone, In Active Sprint or &quot;Not available
                in the current Pre-Alpha Prototype&quot; describe planned architecture and are
                forward-looking statements, not commitments or promises of delivery. Features
                described under PRE-ALPHA PROTOTYPE · ACTIVE DEVELOPMENT describe the current
                experimental desktop build and are subject to active iteration. We may change
                priorities, features and availability at any time.
              </p>
            </>
          ),
        },
        {
          id: "ip",
          title: "Intellectual property",
          body: (
            <>
              <p>
                The site, the BrandOS name and mark, the BrandOS Desktop software, the written
                content and the design of this website are owned by Fullstack Brand LLC or its
                licensors and are protected by intellectual-property laws. These terms grant you
                no ownership rights in them.
              </p>
              <p>
                The <strong>Vela</strong> sample brand shown in the demo (name, mark, palette,
                copy, folder icons and synthetic sonic motif) is a fictional example created for
                this site. You may inspect and download the sample assets to evaluate BrandOS, but
                you may not register or use them as your own brand identity or resell them.
              </p>
              <p>
                Third-party product names mentioned on this site belong to their respective
                owners and are used for identification only. They do not imply endorsement or
                partnership.
              </p>
            </>
          ),
        },
        {
          id: "disclaimer",
          title: "Disclaimers and limitation of liability",
          body: (
            <>
              <p>
                To the maximum extent permitted by law, the site and all Pre-Alpha builds are
                provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any
                kind, express or implied, including merchantability, fitness for a particular purpose,
                title and non-infringement. We do not warrant that the site or builds will be
                uninterrupted, error-free, secure or accurate.
              </p>
              <p>
                To the maximum extent permitted by law, Fullstack Brand LLC and its members,
                employees and contributors will not be liable for any indirect, incidental,
                special, consequential or punitive damages, or for lost profits, revenue, data or
                goodwill, arising out of or relating to your use of the site or Pre-Alpha builds. Where
                liability cannot be excluded, our aggregate liability is limited to the greater of
                the amount you paid us for the relevant build (which is currently zero) or USD 100.
              </p>
            </>
          ),
        },
        {
          id: "changes-law",
          title: "Changes, governing law and contact",
          body: (
            <>
              <p>
                We may update these terms as the product evolves; the &quot;Last updated&quot;
                date above reflects the current version. Continued use after a change means you
                accept the updated terms. These terms are governed by the laws applicable to
                Fullstack Brand LLC&apos;s principal place of business, without regard to
                conflict-of-law rules, and local mandatory consumer protections remain unaffected.
              </p>
              <p>
                Questions about these terms? Email{" "}
                <a href="mailto:contact@fullstackbrand.co">contact@fullstackbrand.co</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
