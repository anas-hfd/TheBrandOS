import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { footerColumns, siteConfig } from "@/content/site";
import { formatVersionLabel } from "@/lib/utils";

import { BrandMark } from "./BrandMark";

interface SiteFooterProps {
  version: string;
  channel: string;
}

export function SiteFooter({ version, channel }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand" aria-label="BrandOS home">
            <BrandMark size={30} />
            <span className="brand-word">
              BrandOS<span className="brand-tld">.tech</span>
            </span>
          </Link>
          <p className="footer-tagline">
            The local-first brand operating system. Seven connected studios, one shared Brand
            Universe.
          </p>
          <div className="footer-status mono">
            <span className="dot dot--emerald" aria-hidden />
            {channel} · {formatVersionLabel(version)} · Windows desktop
          </div>
          <a
            className="footer-fund-link"
            href="https://noexcuses.get.tech/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Applying to the .tech No Excuses Fund · Cohort 01
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} className="footer-col" aria-label={column.title}>
            <h2 className="footer-col-title mono">{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("http") || link.href.startsWith("mailto:") ? (
                    <a href={link.href}>{link.label}</a>
                  ) : (
                    <Link href={link.href}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container footer-bottom">
        <p>
          © 2026 {siteConfig.legalName} · BrandOS ({siteConfig.domain})
        </p>
        <p className="mono footer-built">Create. Connect. Deliver.</p>
      </div>
    </footer>
  );
}
