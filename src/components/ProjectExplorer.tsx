"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { projects } from "@/data/projects";

const filters = ["All", "Full Development", "Frontend Development", "Team Contribution"];

export function ProjectExplorer() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesRole = filter === "All" || project.role === filter;
      const searchable = [project.name, project.category, project.summary, ...project.stack].join(" ").toLowerCase();
      return matchesRole && (!normalized || searchable.includes(normalized));
    });
  }, [filter, query]);

  return (
    <section className="work-section" id="work">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Projects built with purpose.</h2>
        </div>
        <p className="section-intro">A selection of product and enterprise work across frontend and full-stack development.</p>
      </div>

      <div className="project-controls">
        <div className="filter-list" aria-label="Filter projects">
          {filters.map((item) => (
            <button key={item} className={filter === item ? "filter-chip active" : "filter-chip"} onClick={() => setFilter(item)} type="button">
              {item}
            </button>
          ))}
        </div>
        <label className="search-box">
          <Search size={17} aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or technologies" aria-label="Search projects or technologies" />
        </label>
      </div>

      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <article className="project-card" key={project.slug}>
            <div className="project-card-top">
              <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="project-role">{project.role}</span>
            </div>
            <p className="project-category">{project.category}</p>
            <h3>{project.name}</h3>
            <p className="project-summary">{project.summary}</p>
            <div className="tag-list">
              {project.stack.slice(0, 4).map((tech) => <span className="tag" key={tech}>{tech}</span>)}
              {project.stack.length > 4 && <span className="tag muted">+{project.stack.length - 4}</span>}
            </div>
            <Link className="project-link" href={`/projects/${project.slug}`}>
              View case study <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      {visibleProjects.length === 0 && <p className="empty-state">No projects match that search. Try another keyword or filter.</p>}
    </section>
  );
}