"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { navLinks, site } from "@/data/site";
import { trackPortfolioEvent } from "@/lib/analytics";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for the section currently in view (home page only).
  useEffect(() => {
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">TA</span>
          <span className="brand-name">{site.name}</span>
        </Link>

        <nav className="primary-nav" aria-label="Main navigation">
          {navLinks.map(({ id, label }) => (
            <a key={id} href={`/#${id}`} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <a
            className="button button-primary button-sm header-cv"
            href={site.cvPath}
            download
            onClick={() => trackPortfolioEvent("cv_download", { source: "header" })}
          >
            Download CV <Download size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="icon-button menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        <div className="container">
          {navLinks.map(({ id, label }) => (
            <a key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="button button-primary"
            href={site.cvPath}
            download
            onClick={() => {
              trackPortfolioEvent("cv_download", { source: "mobile_nav" });
              setOpen(false);
            }}
          >
            Download CV <Download size={16} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
