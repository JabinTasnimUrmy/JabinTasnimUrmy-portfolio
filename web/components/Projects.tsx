"use client";

import { useMemo, useState } from "react";
import { projects } from "@/lib/content";
import type { Project } from "@/lib/types";
import { type CategoryFilter, countByCategory, filterProjects } from "@/lib/utils";
import { ArrowIcon, SearchIcon } from "./Icons";

const TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-stack" },
  { id: "hpc", label: "HPC" },
  { id: "ai", label: "AI / ML" },
  { id: "devops", label: "DevOps" },
  { id: "data", label: "Data" },
];

function Architecture() {
  return (
    <div className="arch" aria-label="Architecture of this website">
      <div className="arch-node">
        <b>Next.js + TypeScript</b>
        <span>static export · Netlify</span>
      </div>
      <div className="arch-link" />
      <div className="arch-node">
        <b>Go contact API</b>
        <span>validation · rate limit · CORS</span>
      </div>
      <div className="arch-link" />
      <div className="arch-node">
        <b>MongoDB</b>
        <span>messages collection</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isHero = project.id === "portfolio";
  const isPrivate = project.badge === "Private repo";
  const badgeClass = isPrivate ? "badge is-private" : project.badge === "New" ? "badge is-new" : "badge";

  return (
    <article
      className={`panel project reveal ${project.featured ? "is-featured" : ""} ${isHero ? "is-hero" : ""}`}
      style={{ ["--delay" as string]: `${(index % 3) * 70}ms` }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        {project.media && (
          <div className="project-media">
            <img src={project.media.src} alt={project.media.alt} loading="lazy" />
          </div>
        )}
        <div className="project-body">
          <div className="project-foot">
            <h3>{project.title}</h3>
            {project.badge && <span className={badgeClass}>{project.badge}</span>}
          </div>
          {project.tagline && <p className="project-tagline">{project.tagline}</p>}
          <p>{project.summary}</p>
          <div className="project-stack">
            {project.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
          {project.href ? (
            <div className="project-links">
              {project.demo && (
                <a className="project-link" href={project.demo} target="_blank" rel="noopener noreferrer">
                  Live page <ArrowIcon size={14} />
                </a>
              )}
              <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">
                View code <ArrowIcon size={14} />
              </a>
            </div>
          ) : (
            <span className="project-link" style={{ color: "var(--dim)" }}>
              Code available on request
            </span>
          )}
        </div>
      </div>
      {isHero && <Architecture />}
    </article>
  );
}

export default function Projects() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const counts = useMemo(() => countByCategory(projects), []);
  const visible = useMemo(() => filterProjects(projects, category, query), [category, query]);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">03 · Selected work</p>
          <h2 className="section-title">Projects</h2>
          <p className="section-sub">Public repositories link to the code; course work in private repositories is available on request.</p>
        </div>

        <div className="toolbar reveal">
          <div className="tabs" role="tablist" aria-label="Filter projects by category">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                className="tab"
                aria-selected={category === tab.id}
                onClick={() => setCategory(tab.id)}
              >
                {tab.label} <small>{counts[tab.id]}</small>
              </button>
            ))}
          </div>
          <label className="search">
            <SearchIcon />
            <span className="hp">Search projects</span>
            <input type="search" placeholder="Search: cuda, react, go…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>

        <div className={`project-grid ${showAll || query ? "" : "is-short"}`} aria-live="polite">
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
          {visible.length === 0 && <div className="panel empty">No project matches “{query}”. Try another keyword.</div>}
        </div>
        {!showAll && !query && visible.length > 6 && (
          <button type="button" className="btn btn-ghost show-all" onClick={() => setShowAll(true)}>
            Show all {visible.length} projects
          </button>
        )}
      </div>
    </section>
  );
}
