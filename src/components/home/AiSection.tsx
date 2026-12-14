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
  {
    name: "Canvas (AI-to-Vector)",
    copy: "Generate concepts with any image model, then vectorize every logo into editable BrandOS geometry — never trapped as flat rasters.",
    icon: PenTool,
  },
  {
    name: "Motion",
    copy: "Choreography, timing and keyframe assistance powered by specialized video & motion models.",
    icon: Film,
  },
  {
    name: "Sound",
    copy: "Music, SFX, voiceover and canonical brand voice identities built for cross-studio reuse.",
    icon: Music2,
  },
  {
    name: "Packaging",
    copy: "Structures, materials, lighting and staging grounded in Brand Universe tokens.",
    icon: Package,
  },
  {
    name: "Web & Webapps",
    copy: "Brand-locked websites, webapps and dashboards driven by your connected reasoning model.",
    icon: Monitor,
  },
  {
    name: "Assets & Content",
    copy: "Model-agnostic content creation, asset classification and canonical resource discovery.",
    icon: Boxes,
  },
  {
    name: "Iconography",
    copy: "Native branded folder styling and complete business file architecture across teams.",
    icon: FolderOpen,
  },
  {
    name: "Batch Export",
    copy: "QA checks and unified batch export across formats, dimensions and branded OS folders.",
    icon: Archive,
  },
];

const voiceSteps = [
  {
    index: "01",
    title: "Capture or select a voice",
    copy: "Record an authorized spokesperson or connect any AI voice provider in Sound Studio.",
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
    title: "Deploy to websites & webapps",
    copy: "Power live AI Voice Agents and Brand Assistants inside the brand's websites and webapps.",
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
          eyebrow="Next architecture phase · Model-agnostic BYO-AI"
          title={
            <>
              AI that doesn&apos;t lock you into one model — or leave assets{" "}
              <span className="title-em title-em--amber">trapped outside your brand.</span>
            </>
          }
          lead={
            <>
              <p>
                Generic generators force vendor lock-in and spit out isolated flat files with zero
                memory of your geometry, typography or rules. BrandOS is architected as a{" "}
                <strong>model-agnostic (BYO-AI)</strong> operating system: connect any AI provider —
                Claude, ChatGPT, Google Gemini, Flow, Veo, and specialized image, video and voice
                models — for the exact job at hand: visual identity, motion, content creation, and
                full websites and webapps (including dashboards).
              </p>
              <p>
                Every AI-generated logo is automatically vectorized into editable geometry inside
                the canonical BrandOS production cycle — never trapped as a flat raster — while
                Sound Studio voices carry straight into live website and webapp Voice Agents.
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
            <strong>Not available in the current Pre-Alpha Prototype.</strong> Everything in this
            section describes the next architecture phase. It is not presented as a shipping
            feature.
          </p>
          <Clock size={18} aria-hidden />
        </div>

        <div className="ai-grid">
          <article className="ai-card">
            <div className="ai-card-head">
              <span className="ai-layer mono">Layer 01 / Model-agnostic BYO-AI</span>
              <span className="ai-icon" aria-hidden>
                <Boxes size={20} strokeWidth={1.7} />
              </span>
            </div>
            <h3>Connect any model. Own the source truth.</h3>
            <p className="copy">
              Bring Claude, ChatGPT, Google Gemini/Flow/Veo, or specialized image, video and voice
              providers — orchestrated through canonical tokens, visual rules and the dependency
              graph.
            </p>
            <ul className="ai-list">
              <li>Zero model lock-in: pick the best AI per creative task</li>
              <li>AI-generated logos vectorize directly into editable Canvas geometry</li>
              <li>Generate visual identity, motion, content, websites &amp; dashboards</li>
              <li>Propose updates without breaking editable source truth</li>
            </ul>
          </article>

          <article className="ai-card">
            <div className="ai-card-head">
              <span className="ai-layer mono">Layer 02 / Studio-native &amp; AI-to-Vector</span>
              <span className="ai-icon" aria-hidden>
                <PenTool size={20} strokeWidth={1.7} />
              </span>
            </div>
            <h3>Specialist AI inside every studio</h3>
            <p className="copy">
              Each discipline routes to the best-fit model while outputs enter the canonical
              BrandOS cycle as editable vectors, scenes, code and packages.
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
                <span className="ai-layer mono">Layer 03 / Voice-to-Web-Agent continuity</span>
                <h3>A brand&apos;s voice shouldn&apos;t end at a promo video.</h3>
              </div>
              <p className="copy">
                Any voice crafted in Sound Studio — whether human-recorded by an authorized speaker
                or generated via a connected AI voice provider — becomes a first-class Brand
                Universe asset. That exact canonical voice scores your motion reveals and directly
                powers live AI Voice Agents and Brand Assistants embedded inside the brand&apos;s
                websites and webapps.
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
