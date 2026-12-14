import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  index?: string;
  tone?: "default" | "amber";
  align?: "split" | "stack";
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  index,
  tone = "default",
  align = "split",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "section-heading",
        align === "stack" && "section-heading--stack",
        tone === "amber" && "section-heading--amber",
        className,
      )}
    >
      <p className="section-kicker">
        {index ? <span className="section-index">{index}</span> : null}
        <span className="eyebrow">{eyebrow}</span>
      </p>
      <div className="section-heading-row">
        <h2 id={id} className="section-title">
          {title}
        </h2>
        {lead ? <div className="section-lead">{lead}</div> : null}
      </div>
    </div>
  );
}
