import { ArrowDownToLine, ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

import { SubscribeForm } from "@/components/ui/SubscribeForm";
import { siteConfig } from "@/content/site";
import { formatVersionLabel } from "@/lib/utils";

interface FounderSectionProps {
  version: string;
  channel: string;
}

export function FounderSection({ version, channel }: FounderSectionProps) {
  return (
    <section id="updates" className="section section--founder">
      <div className="container">
        <div className="founder-grid">
          <div className="founder-main">
            <p className="section-kicker">
              <span className="section-index">05</span>
              <span className="eyebrow">Founder &amp; why now</span>
            </p>
            <h2 className="founder-title">
              Built by a creative technologist{" "}
              <span className="title-em">tired of broken brand handovers.</span>
            </h2>
            <p className="founder-copy">
              BrandOS was born inside real agency production at Fullstack Brand LLC, where
              delivering a cohesive identity meant stitching together disconnected vector, motion,
              audio, 3D and web workflows by hand.
            </p>
            <p className="founder-copy">
              We built BrandOS to become the unified operating system for modern studios,
              independent designers and AI-native brands — starting with the connected desktop
              foundation that works today.
            </p>

            <div className="founder-signature">
              <div className="founder-avatar" aria-hidden>
                <span className="mono">FB</span>
              </div>
              <div>
                <strong>Founder &amp; creative technologist</strong>
                <span>Fullstack Brand LLC · builders of BrandOS</span>
              </div>
            </div>

            <div className="final-cta">
              <div>
                <span className="eyebrow">Final call</span>
                <h3>Test the real desktop build today.</h3>
                <p>
                  Windows {channel} · {formatVersionLabel(version)}. No account, no gate — then
                  inspect the live handover output in your browser.
                </p>
              </div>
              <div className="final-cta-actions">
                <Link href="/download" className="btn btn--primary">
                  <ArrowDownToLine size={16} aria-hidden />
                  Download Windows Pre-Alpha
                </Link>
                <Link href="/demo" className="btn btn--outline">
                  Open live handover demo
                  <ArrowUpRight size={16} aria-hidden />
                </Link>
                <a href={`mailto:${siteConfig.email}`} className="final-cta-mail">
                  <Mail size={15} aria-hidden />
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          <aside className="updates-card" aria-labelledby="updates-title">
            <div className="updates-card-top mono">
              <span>Build notes</span>
              <span className="updates-card-status">
                <span className="dot dot--emerald" aria-hidden />
                Direct from the workbench
              </span>
            </div>
            <h3 id="updates-title">Follow the build from pre-Alpha to voice.</h3>
            <p>
              Get an email when the next Pre-Alpha Prototype build lands, when a new product film is
              published, or when a roadmap milestone moves into the product. No noise, no list
              sharing.
            </p>
            <SubscribeForm />
            <div className="updates-card-foot">
              <span className="mono">Backed by real work</span>
              <span>Build {formatVersionLabel(version)} · Windows desktop</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
