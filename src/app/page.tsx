import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Github, Globe, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { ContactBox } from "@/components/ContactBox";
import { HeroInspector } from "@/components/HeroInspector";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { education, experience, skillGroups } from "@/data/experience";
import { websiteShowcaseCategories } from "@/data/projects";
import { heroFacts, site } from "@/data/site";
import { buildHomeJsonLd, serializeJsonLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildHomeJsonLd()) }}
        />
        {/* Hero */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-eyebrow">
                <span className="status-dot" aria-hidden="true" />
                {site.role} · Mukalla, Yemen
              </p>
              <h1 id="hero-title">
                I turn complex business systems into interfaces people <em>actually use</em>.
              </h1>
              <p className="hero-lead">
                Front-end developer and technical consultant building React and Next.js applications for ERP, POS,
                education, and public-sector platforms, and the APIs behind them when a project needs it.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  View selected work <ArrowDown size={17} aria-hidden="true" />
                </a>
                <a className="button button-ghost" href={site.cvPath} download>
                  Download CV <Download size={17} aria-hidden="true" />
                </a>
                <div className="hero-social">
                  <a className="icon-button" href={`mailto:${site.contactEmail}`} aria-label={`Email ${site.contactEmail}`}>
                    <Mail size={18} aria-hidden="true" />
                  </a>
                  <a className="icon-button" href={site.whatsapp.url} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${site.whatsapp.display}`}>
                    <MessageCircle size={18} aria-hidden="true" />
                  </a>
                  <a className="icon-button" href={site.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                    <Linkedin size={18} aria-hidden="true" />
                  </a>
                  <a className="icon-button" href={site.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                    <Github size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <dl className="hero-facts">
                {heroFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <HeroInspector />
          </div>
        </section>

        {/* Work */}
        <section className="section" id="work" aria-labelledby="work-title">
          <div className="container">
            <Reveal className="section-head">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2 id="work-title">Case studies from enterprise, product, and team work.</h2>
              </div>
              <p className="section-intro">
                Each case study states my exact role, so you can see what I built myself and what I contributed to as part of a team.
              </p>
            </Reveal>
            <ProjectExplorer />

            <Reveal className="web-showcase">
              <div className="web-showcase-head">
                <div>
                  <p className="eyebrow"><Globe size={13} aria-hidden="true" /> Web Design &amp; Programming</p>
                  <h3>35+ custom websites &amp; institutional portals designed and shipped.</h3>
                </div>
                <Link className="text-link" href="/projects/websites-design-development">
                  View website design case study <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <div className="web-showcase-grid">
                {websiteShowcaseCategories.map((item) => (
                  <article className="web-showcase-card" key={item.title}>
                    <span className="web-showcase-scope">{item.scope}</span>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Experience */}
        <section className="section section-alt" id="experience" aria-labelledby="experience-title">
          <div className="container">
            <Reveal className="section-head">
              <div>
                <p className="eyebrow">Experience</p>
                <h2 id="experience-title">Building for the web since 2011.</h2>
              </div>
              <a className="text-link" href={site.cvPath} target="_blank" rel="noopener">
                Full history in the CV <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </Reveal>
            <ol className="timeline">
              {experience.map((item) => (
                <li key={`${item.company}-${item.role}`}>
                  <Reveal className="timeline-item">
                    <div className="timeline-meta">
                      <span className="timeline-period">{item.period}</span>
                      <span className="timeline-location">{item.location}</span>
                    </div>
                    <div className="timeline-body">
                      <h3>
                        {item.role}
                        {item.current && <span className="current-badge">Current</span>}
                      </h3>
                      <p className="timeline-company">{item.company}</p>
                      <ul>
                        {item.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Toolkit */}
        <section className="section" id="toolkit" aria-labelledby="toolkit-title">
          <div className="container">
            <Reveal className="section-head">
              <div>
                <p className="eyebrow">Toolkit</p>
                <h2 id="toolkit-title">From the interface to the database.</h2>
              </div>
              <p className="section-intro">
                Front-end is where I go deepest. I also build REST APIs and data models with NestJS and ASP.NET Core, and I handle hosting and deployment for the projects I run.
              </p>
            </Reveal>
            <div className="skill-grid">
              {skillGroups.map((group, index) => (
                <Reveal className="skill-card" key={group.title} delay={index * 0.06}>
                  <h3>{group.title}</h3>
                  <ul className="tag-list">
                    {group.items.map((item) => (
                      <li className="tag" key={item}>{item}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <dl className="credentials">
                {education.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>
                      <strong>{item.value}</strong>
                      <span>{item.detail}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="container">
            <Reveal className="contact-card">
              <div className="contact-grid">
                <div className="contact-info">
                  <p className="eyebrow">Contact</p>
                  <h2 id="contact-title">Let&apos;s talk about your project or team.</h2>
                  <p className="contact-lead">
                    Reach out directly via email, WhatsApp, or phone—or send a quick note using the contact box.
                  </p>

                  <ul className="contact-channels">
                    <li>
                      <a href={`mailto:${site.contactEmail}`} className="channel-item">
                        <Mail size={18} aria-hidden="true" />
                        <span>
                          <small>Email</small>
                          <strong>{site.contactEmail}</strong>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href={site.whatsapp.url} target="_blank" rel="noreferrer" className="channel-item">
                        <MessageCircle size={18} aria-hidden="true" />
                        <span>
                          <small>WhatsApp</small>
                          <strong>{site.whatsapp.display}</strong>
                        </span>
                      </a>
                    </li>
                    {site.phones.map((phone) => (
                      <li key={phone.tel}>
                        <a href={phone.tel} className="channel-item">
                          <Phone size={18} aria-hidden="true" />
                          <span>
                            <small>{phone.label}</small>
                            <strong>{phone.display}</strong>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>

                  <div className="contact-secondary">
                    <a className="button button-ghost" href={site.linkedinUrl} target="_blank" rel="noreferrer">
                      <Linkedin size={17} aria-hidden="true" /> LinkedIn
                    </a>
                    <a className="button button-ghost" href={site.githubUrl} target="_blank" rel="noreferrer">
                      <Github size={17} aria-hidden="true" /> GitHub
                    </a>
                    <a className="button button-ghost" href={site.cvPath} download>
                      <Download size={17} aria-hidden="true" /> Download CV
                    </a>
                  </div>
                </div>

                <ContactBox />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
