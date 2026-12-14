import {
  Archive,
  Boxes,
  Clock,
  Film,
  FolderOpen,
  Mic,
  Monitor,
  Music2,
  Package,
  PenTool,
  ShieldCheck,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";

const studioAi = [
  { name: "Canvas", copy: "Visual concepts, vector refinement and mark variants.", icon: PenTool },
  { name: "Motion", copy: "Choreography, timing and keyframe assistance.", icon: Film },
  { name: "Sound", copy: "Music, SFX, voiceover and sonic identity.", icon: Music2 },
  { name: "Packaging", copy: "Structures, materials, lighting and staging.", icon: Package },
  { name: "Web", copy: "Brand-locked structure, sections and copy.", icon: Monitor },
  { name: "Assets", copy: "Classify, organize and surface canonical resources.", icon: Boxes },
  { name: "Iconography", copy: "Icon families and branded folder composition.", icon: FolderOpen },
  { name: "Handover", copy: "QA checks and client-ready package organization.", icon: Archive },
];

const voiceSteps = [
  {
    index: "01",
    title: "Capture or select a voice",
    copy: "Record an authorized spokesperson or choose a compatible AI voice provider.",
    icon: Mic,
  },
  {
    index: "02",
    title: "Make it a canonical asset",
    copy: "Store the voice identity in the Brand Universe with consent, rights and usage metadata.",
    icon: Boxes,
  },
  {
    index: "03",
    title: "Score motion and sound",
    copy: "Reuse the same voice and sonic identity across reveals, narration and sonic deliverables.",
    icon: Music2,
  },
  {
    index: "04",
    title: "Deploy to the live website",
    copy: "Embed Brand Assistants and Voice Agents in Web Studio sites, with spoken responses where enabled.",
    icon: Monitor,
  },
];

export function AiSection() {
  return (
    <section id="ai-vision" className="section section--ai">
      <div className="container">
        <SectionHeading
          tone="amber"
          index="AI"
          eyebrow="Next architecture phase · Brand-governed AI"
          title={
            <>
              AI that doesn&apos;t hallucinate off-brand — because it lives{" "}
              <span className="title-em title-em--amber">inside the Brand Operating System.</span>
            </>
          }
          lead={
            <>
              <p>
                Generic generators produce isolated assets with no memory of geometry, typography,
                provenance or rules. BrandOS already owns the Brand Universe and Dependency Graph
                — so AI is being architected at two deep layers, then extended into a third.
              </p>
              <p>
                That third layer is brand voice: a recognizable identity that carries from Sound
                Studio into the website&apos;s live assistants.
              </p>
            </>
          }
        />

        <div className="roadmap-banner" role="note">
          <span className="status-pill status-pill--amber">
            <span className="dot" aria-hidden />
            Roadmap architecture
          </span>
          <p>
            <strong>Not available in the current Windows Alpha.</strong> Everything in this section
            describes the next architecture phase. It is not presented as a shipping feature.
          </p>
          <Clock size={18} aria-hidden />
        </div>

        <div className="ai-grid">
          <article className="ai-card">
            <div className="ai-card-head">
              <span className="ai-layer mono">Layer 01 / Universe-level</span>
              <span className="ai-icon" aria-hidden>
                <Boxes size={20} strokeWidth={1.7} />
              </span>
            </div>
            <h3>BrandOS Intelligence</h3>
            <p className="copy">
              An overarching brand-aware orchestrator connected directly to canonical tokens,
              visual rules, provenance and dependency links.
            </p>
            <ul className="ai-list">
              <li>Interpret briefs against canonical brand context</li>
              <li>Check consistency across every studio</li>
              <li>Coordinate multi-stage creative workflows</li>
              <li>Propose updates without breaking editable source truth</li>
            </ul>
          </article>

          <article className="ai-card">
            <div className="ai-card-head">
              <span className="ai-layer mono">Layer 02 / Studio-native</span>
              <span className="ai-icon" aria-hidden>
                <PenTool size={20} strokeWidth={1.7} />
              </span>
            </div>
            <h3>Specialist AI in every studio</h3>
            <p className="copy">
              Purpose-built assistance tuned to each discipline, operating on the same Brand
              Universe instead of guessing from scratch.
            </p>
            <ul className="ai-spec-grid">
              {studioAi.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <Icon size={15} strokeWidth={1.7} aria-hidden />
                    <span>
                      <strong>{item.name}</strong>
                      <span>{item.copy}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </article>

          <article className="ai-card ai-card--voice">
            <div className="ai-voice-head">
              <div>
                <span className="ai-layer mono">Layer 03 / Brand voice continuity</span>
                <h3>A brand&apos;s voice shouldn&apos;t end at a promo video.</h3>
              </div>
              <p className="copy">
                The exact voice crafted in Sound Studio — recorded from an authorized spokesperson
                or generated through an integrated AI voice provider — becomes a first-class Brand
                Universe asset. That same canonical voice can score motion reveals and power
                interactive AI Voice Agents and Brand Assistants embedded in the website you
                build in Web Studio.
              </p>
            </div>

            <ol className="voice-flow" aria-label="Planned Voice-to-Web-Agent flow">
              {voiceSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={step.index} className="voice-step">
                    <div className="voice-step-top mono">
                      <span>{step.index}</span>
                      <span className="voice-step-planned">Planned</span>
                    </div>
                    <span className="voice-step-icon" aria-hidden>
                      <Icon size={22} strokeWidth={1.6} />
                    </span>
                    <h4>{step.title}</h4>
                    <p>{step.copy}</p>
                    {index < voiceSteps.length - 1 ? (
                      <span className="voice-connector" aria-hidden>
                        <span />
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 1.5L7 5L2 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ol>

            <div className="ai-voice-note">
              <ShieldCheck size={17} aria-hidden />
              <p>
                Planned capability, not a current feature. Recorded or cloned voices will require
                explicit rights, authorization and consent; provider integrations will be subject
                to their own terms and availability.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
