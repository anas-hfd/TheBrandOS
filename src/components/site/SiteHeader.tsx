"use client";

import { ArrowDownToLine, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { navLinks } from "@/content/site";
import { cn, formatVersionLabel } from "@/lib/utils";

import { BrandMark } from "./BrandMark";

interface SiteHeaderProps {
  version: string;
  channel: string;
}

export function SiteHeader({ version, channel }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={cn("site-header", open && "menu-open")}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="BrandOS home" onClick={closeMenu}>
          <BrandMark size={30} />
          <span className="brand-word">
            BrandOS<span className="brand-tld">.tech</span>
          </span>
          <span className="brand-badge mono">
            {channel.slice(0, 1).toUpperCase() + channel.slice(1)} {formatVersionLabel(version)}
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map((link) => {
            const isRoute = !link.href.includes("#");
            const active = isRoute && (pathname === link.href || pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn("nav-link", active && "is-active")}
                aria-current={active ? "page" : undefined}
              >
                {link.live ? <span className="nav-live-dot" aria-hidden /> : null}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <Link href="/download" className="btn btn--primary btn--sm header-cta">
            Download Alpha
            <ArrowDownToLine size={15} aria-hidden />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      <div id="mobile-navigation" className={cn("mobile-nav", open && "is-open")} hidden={!open}>
        <nav className="container mobile-nav-inner" aria-label="Mobile">
          {navLinks.map((link, index) => (
            <Link key={link.href} href={link.href} className="mobile-nav-link" onClick={closeMenu}>
              <span className="mobile-nav-index mono">{String(index + 1).padStart(2, "0")}</span>
              <span>{link.label}</span>
              {link.live ? <span className="nav-live-dot" aria-hidden /> : null}
            </Link>
          ))}
          <Link href="/download" className="btn btn--primary mobile-nav-cta" onClick={closeMenu}>
            Download Alpha
            <ArrowDownToLine size={16} aria-hidden />
          </Link>
          <p className="mobile-nav-note mono">
            {channel} {formatVersionLabel(version)} · Windows 10 / 11 · 64-bit
          </p>
        </nav>
      </div>
    </header>
  );
}
