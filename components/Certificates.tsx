"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";
import { CERTIFICATES, withBasePath } from "@/lib/config";
import { SectionWrapper } from "./SectionWrapper";

const CERT_CATEGORIES = ["All", "Web Development", "Backend"] as const;
type CertFilter = (typeof CERT_CATEGORIES)[number];

/**
 * Filterable Certificates showcase displaying verified credentials.
 */
export function Certificates() {
  const [filter, setFilter] = useState<CertFilter>("All");
  const shouldReduceMotion = useReducedMotion();

  const filtered =
    filter === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === filter);

  return (
    <SectionWrapper id="certificates" ariaLabelledBy="certificates-heading">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Credentials
          </p>
          <h2
            id="certificates-heading"
            className="font-display heading-section mt-3 font-bold text-[var(--text)]"
          >
            Certifications &amp; achievements.
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter certificates by category"
          className="inline-flex flex-wrap gap-2"
        >
          {CERT_CATEGORIES.map((category) => {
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
        className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((cert, index) => (
          <motion.a
            key={cert.id}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            variants={
              shouldReduceMotion
                ? undefined
                : {
                    hidden: { opacity: 0, y: 16 },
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
            <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
              <Image
                src={withBasePath(cert.image)}
                alt={`${cert.title} certificate`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                {cert.category}
              </span>
            </div>

            <div className="flex flex-1 items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-2.5">
                <Award
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-sm font-bold text-[var(--text)]">
                  {cert.title}
                </h3>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
                aria-hidden="true"
              />
            </div>
          </motion.a>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
