import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { buildProjectJsonLd, serializeJsonLd } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  const pageTitle = `${project.name} | ${site.name}`;
  return {
    title: project.name,
    description: project.summary,
    keywords: [...project.stack, project.category, site.name],
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: pageTitle,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <SiteHeader />
      <main id="main" className="case-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildProjectJsonLd(project)) }}
        />
        <header className="case-hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/#work"><ArrowLeft size={15} aria-hidden="true" /> Selected work</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{project.name}</span>
            </nav>
            <p className="eyebrow">{project.category}</p>
            <h1>{project.name}</h1>
            <p className="case-lead">{project.summary}</p>
          </div>
        </header>

        <div className="container case-layout">
          <article className="case-body">
            <Reveal className="case-block">
              <h2>About the project</h2>
              <p>{project.overview}</p>
            </Reveal>
            <Reveal className="case-block">
              <h2>What I worked on</h2>
              <ul className="contribution-list">
                {project.contribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="case-block">
              <h2>Architecture</h2>
              <p>{project.architecture}</p>
            </Reveal>
          </article>

          <aside className="case-aside" aria-label="Project details">
            <dl className="case-facts">
              <div>
                <dt>My role</dt>
                <dd>{project.roleDetail ?? project.role}</dd>
              </div>
              <div>
                <dt>Project area</dt>
                <dd>{project.category}</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>
                  <ul className="tag-list">
                    {project.stack.map((item) => (
                      <li className="tag" key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
            <div className="scope-note">
              <p className="scope-title"><Info size={15} aria-hidden="true" /> Scope &amp; accuracy</p>
              <p>{project.scopeNote}</p>
            </div>
          </aside>
        </div>

        <nav className="container case-pager" aria-label="More case studies">
          <Link href={`/projects/${previous.slug}`} className="pager-link">
            <span className="pager-label"><ArrowLeft size={15} aria-hidden="true" /> Previous</span>
            <span className="pager-title">{previous.name}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="pager-link pager-next">
            <span className="pager-label">Next <ArrowRight size={15} aria-hidden="true" /></span>
            <span className="pager-title">{next.name}</span>
          </Link>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
