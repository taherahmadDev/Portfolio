import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return { title: `${project.name} | Taher Ahmad`, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="case-page">
      <header className="site-header case-header">
        <Link href="/" className="wordmark">TA<span>.</span></Link>
        <Link href="/#work" className="back-link"><ArrowLeft size={16} /> All projects</Link>
        <a className="header-link" href="https://github.com/taherahmadDev" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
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