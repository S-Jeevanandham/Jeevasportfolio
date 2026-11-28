"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { ProjectItem, withBasePath } from "@/lib/config";
import { useTilt } from "@/lib/hooks/useTilt";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

/**
 * Compact, high-contrast project card with subtle spring 3D tilt,
 * Problem -> Solution -> Result highlights, and live/source links.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const { ref, rotateX, rotateY, onMouseMove, onMouseLeave } = useTilt(3.5);

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={
        shouldReduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }
      }
      variants={
        shouldReduceMotion
          ? undefined
          : {
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.4,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }
      }
      className="card-surface group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] hover:-translate-y-0.5 hover:border-[var(--accent)]"
    >
      {/* Compact Preview Image */}
      <div className="relative h-48 w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)] sm:h-52">
        <Image
          src={withBasePath(project.image)}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={Boolean(project.featured)}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
            {project.category}
          </span>
          {project.featured && (
            <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-contrast)]">
              Featured
            </span>
          )}
        </div>
      </div>

      {/* Compact Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-xl font-extrabold tracking-tight text-[var(--text)]">
            {project.title}
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            <span className="font-semibold text-[var(--text)]">Solution: </span>
            {project.solution}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--accent)]">
            <span className="font-semibold">Impact: </span>
            {project.result}
          </p>

          {/* Tech tags */}
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-muted)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* Action links */}
        <div className="mt-4 flex items-center gap-4 border-t border-[var(--border)] pt-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              Source
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
