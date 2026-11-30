import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Code2, Layers3, Workflow } from "lucide-react";
import { ProjectExplorer } from "@/components/ProjectExplorer";

const capabilities = [
  { icon: Code2, title: "Frontend Engineering", text: "Responsive interfaces, component systems, and maintainable React applications." },
  { icon: Layers3, title: "Full-Stack Development", text: "End-to-end application work with .NET, APIs, databases, and modern web stacks." },
  { icon: Workflow, title: "Application Architecture", text: "Feature-oriented structure, integration patterns, and practical engineering workflows." },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="Taher Ahmad home">TA<span>.</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-link" href="https://github.com/taherahmadDev" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPER · WEB & ENTERPRISE</p>
          <h1>Building digital products with <span>clarity</span> and purpose.</h1>
          <p className="hero-description">I&apos;m Taher Ahmad, a developer focused on frontend engineering and full-stack application development. I turn complex requirements into structured, usable software.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore selected work <ArrowDown size={17} /></a>
            <a className="button button-secondary" href="https://www.linkedin.com/in/taher-ahmad-72787396/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={17} /></a>
          </div>
          <div className="hero-meta"><span>Based in Yemen</span><span className="meta-divider" /><span>Frontend · Full Stack</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract geometric composition">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core">TA<span>.</span></div>
          <div className="art-label label-top">BUILD / 01</div><div className="art-label label-bottom">THINK · SHIP · REFINE</div>
          <div className="art-cross cross-one" /><div className="art-cross cross-two" />
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </section>

      <section className="about-section section-wrap" id="about">
        <div className="section-kicker"><span>01</span> / ABOUT</div>
        <div className="about-content">
          <h2>Engineering thoughtful experiences, from interface to infrastructure.</h2>
          <p>My work spans modern frontend applications and full-stack systems. I enjoy shaping clear interfaces, connecting them to reliable APIs, and organizing codebases so teams can build and maintain products with confidence.</p>
          <div className="capability-grid">
            {capabilities.map(({ icon: Icon, title, text }) => (
              <article className="capability" key={title}><Icon size={21} /><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <div className="section-wrap"><ProjectExplorer /></div>

      <section className="contact-section section-wrap" id="contact">
        <div className="section-kicker"><span>03</span> / CONTACT</div>
        <div className="contact-content">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>Let&apos;s build something <span>meaningful.</span></h2>
          <p className="contact-description">For professional conversations and project inquiries, connect through LinkedIn or GitHub.</p>
          <div className="contact-links">
            <a href="https://www.linkedin.com/in/taher-ahmad-72787396/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} /></a>
            <a href="https://github.com/taherahmadDev" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <footer className="site-footer"><Link href="/" className="wordmark">TA<span>.</span></Link><span>© {new Date().getFullYear()} Taher Ahmad</span><span>Designed & built with Next.js</span></footer>
    </main>
  );
}