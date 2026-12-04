import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="not-found">
        <div className="container">
          <p className="eyebrow">404 · Page not found</p>
          <h1>This page doesn&apos;t exist.</h1>
          <p className="case-lead">The link may be outdated. The case studies and CV are on the home page.</p>
          <Link href="/" className="button button-primary">
            <ArrowLeft size={17} aria-hidden="true" /> Back to home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
