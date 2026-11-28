"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PROJECTS } from "@/lib/config";
import { SectionWrapper } from "./SectionWrapper";
import { ProjectCard } from "./ProjectCard";

const CATEGORIES = ["All", "Full Stack", "Frontend"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

/**
 * Filterable Projects showcase with staggered grid entrance
 * and a larger featured project card.
 */
export function Projects() {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <SectionWrapper id="work" ariaLabelledBy="work-heading">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Selected Work
          </p>
          <h2
            id="work-heading"
            className="font-display heading-section mt-3 font-bold text-[var(--text)]"
          >
            Projects built to solve real workflows.
          </h2>
        </div>

        {/* Category Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                    : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={filter}
        initial={shouldReduceMotion ? undefined : "hidden"}
        animate={shouldReduceMotion ? undefined : "visible"}
        className="mt-10 grid gap-6 md:grid-cols-2"
      >
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
