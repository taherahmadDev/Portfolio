import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  const title = `${project.name} | Taher Ahmad`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.summary,
      type: "article",
      images: [{ url: site.portrait.src, width: site.portrait.width, height: site.portrait.height, alt: site.portrait.alt }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="case-page">
      <header className="site-header case-header">
        <Link href="/" className="wordmark">TA<span>.</span></Link>
        <Link href="/#work" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
        <div className="header-actions">
          <a className="header-link" href={site.cvPath} target="_blank" rel="noopener" aria-label="Open CV (PDF)">CV <FileText size={15} aria-hidden="true" /></a>
          <a className="header-link" href={site.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </header>
      <article className="case-content">
        <p className="eyebrow">SELECTED WORK / CASE STUDY</p>
        <p className="project-category">{project.category}</p>
        <h1>{project.name}</h1>
        <p className="case-lead">{project.summary}</p>
        <div className="case-meta"><div><span>MY ROLE</span><strong>{project.role}</strong></div><div><span>PROJECT AREA</span><strong>{project.category}</strong></div></div>
        <section className="case-block"><p className="eyebrow">OVERVIEW</p><h2>About the project</h2><p>{project.overview}</p></section>
        <section className="case-block"><p className="eyebrow">CONTRIBUTION</p><h2>What I worked on</h2><ul className="contribution-list">{project.contribution.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section className="case-block"><p className="eyebrow">ENGINEERING</p><h2>Technology & architecture</h2><div className="tag-list case-tags">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div><p>{project.architecture}</p></section>
        <aside className="scope-note"><strong>Scope & accuracy</strong><p>{project.scopeNote}</p></aside>
        <Link href="/#work" className="back-to-work"><ArrowLeft size={16} /> Back to selected work</Link>
      </article>
      <footer className="site-footer"><Link href="/" className="wordmark">TA<span>.</span></Link><span>© {new Date().getFullYear()} Taher Ahmad</span><span>Selected work</span></footer>
    </main>
  );
}