"use client";

import { useState } from "react";
import type { Project, ProjectClassification } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";

const FILTERS: Array<"All" | ProjectClassification> = [
  "All",
  "Self-Initiated",
  "Client Commission",
  "Concept",
];

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectClassification>("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.classification === activeFilter);

  return (
    <div className="space-y-12">
      <div
        className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-6"
        role="group"
        aria-label="Filter projects by classification"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          const count =
            filter === "All"
              ? projects.length
              : projects.filter((p) => p.classification === filter).length;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                isActive
                  ? "border-accent bg-accent text-bg-primary"
                  : "border-border-subtle bg-bg-secondary text-text-secondary hover:border-text-primary hover:text-text-primary"
              }`}
            >
              <span>{filter}</span>
              <span className={isActive ? "text-bg-primary/80" : "text-text-secondary/70"}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="border border-border-subtle bg-bg-secondary p-10 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            No Entries Yet
          </p>
          <p className="mt-3 text-sm text-text-secondary">
            There are currently no published projects under the &ldquo;{activeFilter}&rdquo; classification.
          </p>
        </div>
      ) : (
        <div className="space-y-14">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              layout={idx === 0 ? "wide" : "standard"}
            />
          ))}
        </div>
      )}
    </div>
  );
}
