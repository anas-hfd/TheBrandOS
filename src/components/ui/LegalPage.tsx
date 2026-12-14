import type { ReactNode } from "react";

import "@/styles/pages.css";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface LegalPageProps {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  updated: string;
  sections: LegalSection[];
}

export function LegalPage({ eyebrow, title, lead, updated, sections }: LegalPageProps) {
  return (
    <div className="page legal-page">
      <section className="page-hero page-hero--compact">
        <div className="container legal-hero">
          <p className="hero-pill">
            <span className="dot dot--violet" aria-hidden />
            {eyebrow}
          </p>
          <h1>{title}</h1>
          <p className="page-lead">{lead}</p>
          <p className="legal-updated mono">Last updated · {updated}</p>
        </div>
      </section>

      <section className="section legal-section">
        <div className="container legal-layout">
          <aside className="legal-toc">
            <span className="mono legal-toc-title">On this page</span>
            <nav aria-label="On this page">
              {sections.map((section, index) => (
                <a key={section.id} href={`#${section.id}`}>
                  <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="legal-body">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="legal-block">
                <h2>{section.title}</h2>
                <div className="legal-prose">{section.body}</div>
              </section>
            ))}
          </article>
        </div>
      </section>
    </div>
  );
}
