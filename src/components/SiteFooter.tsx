import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          <span className="brand-mark" aria-hidden="true">TA</span>
          <span className="brand-name">{site.name}</span>
        </Link>
        <p className="footer-note">© {new Date().getFullYear()} {site.name} · {site.location}</p>
        <div className="footer-links">
          <a href={`mailto:${site.contactEmail}`}>Email <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={site.whatsapp.url} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={site.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={site.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={site.cvPath} target="_blank" rel="noopener">CV (PDF) <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
