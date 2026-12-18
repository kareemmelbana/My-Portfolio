import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

import { featuredProjects, moreProjects, type Project } from "@/data/portfolio";

import { Reveal } from "./Reveal";
import { Section } from "./Section";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
      >
        Live Demo
        <ArrowUpRight aria-hidden className="size-4" />
      </a>
    </div>
  );
}

function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {tech.map((t) => (
        <li
          key={t}
          className="rounded-md border border-border bg-surface-raised px-2.5 py-1 font-mono text-[0.7rem] text-muted-foreground"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function CompactCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal delay={delay} className="project-card flex flex-col overflow-hidden">
      <img
        src={project.image}
        alt={project.alt}
        width={1200}
        height={800}
        loading="lazy"
        decoding="async"
        className="aspect-3/2 w-full object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold">{project.name}</h3>
        <p className="mt-1.5 text-xs font-medium text-primary">
          {project.role}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <TechList tech={project.tech} />
        <ProjectLinks project={project} />
      </div>
    </Reveal>
  );
}

export function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false);

  return (
    <Section
      id="projects"
      index="04"
      label="Projects"
      title="Selected work"
      intro="A selection of storefronts, service websites, and digital experiences built around real user needs."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {featuredProjects.map((project, i) => (
          <CompactCard key={project.slug} project={project} delay={(i % 2) * 60} />
        ))}
      </div>

      <Reveal className="mt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-2xl font-bold">More projects</h3>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-controls="more-projects"
              aria-expanded={showAllProjects}
              onClick={() => setShowAllProjects(true)}
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/20"
            >
              Show all projects
              <ChevronDown aria-hidden className="size-4" />
            </button>
            {showAllProjects ? (
              <button
                type="button"
                aria-controls="more-projects"
                onClick={() => setShowAllProjects(false)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-raised px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Hide projects
                <ChevronUp aria-hidden className="size-4" />
              </button>
            ) : null}
          </div>
        </div>
      </Reveal>

      {showAllProjects ? (
        <div id="more-projects" className="mt-8 grid gap-5 sm:grid-cols-2">
          {moreProjects.map((project, i) => (
            <CompactCard
              key={project.slug}
              project={project}
              delay={(i % 2) * 70}
            />
          ))}
        </div>
      ) : null}
    </Section>
  );
}
