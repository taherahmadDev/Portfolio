"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { trackPortfolioEvent } from "@/lib/analytics";

const filters = ["All", "Full Development", "Frontend Development", "Team Contribution"] as const;
type Filter = (typeof filters)[number];

const roleTone: Record<string, string> = {
  "Full Development": "tone-full",
  "Frontend Development": "tone-frontend",
  "Team Contribution": "tone-team",
};

function matchesFilter(project: Project, activeFilter: Filter): boolean {
  if (activeFilter === "All") return true;
  if (activeFilter === "Team Contribution") {
    return project.role === "Team Contribution" || Boolean(project.teamCollaboration);
  }
  return project.role === activeFilter;
}

export function ProjectExplorer() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const item of filters) {
      result[item] = projects.filter((project) => matchesFilter(project, item)).length;
    }
    return result;
  }, []);

  const visibleProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const searchable = [
        project.name,
        project.category,
        project.role,
        project.roleBadge,
        project.roleDetail,
        project.summary,
        ...project.stack,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return matchesFilter(project, filter) && (!normalized || searchable.includes(normalized));
    });
  }, [filter, query]);

  const resetFilters = () => {
    setFilter("All");
    setQuery("");
  };

  return (
    <>
      <div className="project-controls">
        <div className="filter-list" role="group" aria-label="Filter projects by role">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className="filter-chip"
              aria-pressed={filter === item}
                            onClick={() => {
                setFilter(item);
                trackPortfolioEvent("project_filter", { role: item });
              }}
            >
              {item}
              <span className="filter-count">{counts[item] ?? 0}</span>
            </button>
          ))}
        </div>
        <label className="search-box">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or technology"
            aria-label="Search projects by name or technology"
          />
          {query && (
            <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </label>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} shown
      </p>

      <motion.ul className="project-grid" layout>
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link className="project-card" href={`/projects/${project.slug}`}>
                <div className="project-card-top">
                  <span className="project-category">{project.category}</span>
                  <span className={`role-badge ${roleTone[project.role] ?? ""}`}>{project.roleBadge ?? project.role}</span>
                </div>
                <h3>{project.name}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="tag-list">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span className="tag" key={tech}>{tech}</span>
                  ))}
                  {project.stack.length > 4 && <span className="tag tag-muted">+{project.stack.length - 4}</span>}
                </div>
                <span className="project-link">
                  Read case study <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visibleProjects.length === 0 && (
        <div className="empty-state">
          <p>No projects match “{query.trim()}”{filter !== "All" ? ` in ${filter}` : ""}.</p>
          <button type="button" className="button button-ghost button-sm" onClick={resetFilters}>
            Show all projects
          </button>
        </div>
      )}
    </>
  );
}
