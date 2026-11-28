"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Code2, Database, FileDown, Layers } from "lucide-react";
import { SITE_CONFIG, STATS, withBasePath } from "@/lib/config";
import { SectionWrapper } from "./SectionWrapper";
import { MagneticButton } from "./MagneticButton";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    const controls = animate(0, value, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, shouldReduceMotion, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

const FOCUS_PILLARS = [
  {
    icon: Layers,
    title: "Backend Architecture",
    detail: "RESTful APIs, clean service layers, and authentication in Java & Spring Boot.",
  },
  {
    icon: Code2,
    title: "Frontend Craft",
    detail: "Accessible, responsive UI with React, Next.js, TypeScript, and Tailwind CSS.",
  },
  {
    icon: Database,
    title: "Data Modeling",
    detail: "Structured relational schemas in MySQL and flexible document stores in MongoDB.",
  },
];

/**
 * 2-column About section with editorial story, Full Stack Focus card
 * (theme-aware accent border), and 3 scroll-triggered count-up stat blocks.
 */
export function About() {
  return (
    <SectionWrapper id="about" ariaLabelledBy="about-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left: Story */}
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            About Me
          </p>
          <h2
            id="about-heading"
            className="font-display heading-section mt-3 font-extrabold text-[var(--text)]"
          >
            Let me introduce myself
          </h2>

          <div className="mt-6 space-y-4 text-base text-[var(--text-muted)]">
            <p>
              I&apos;m <strong className="text-[var(--text)]">{SITE_CONFIG.fullName}</strong>, a
              Full Stack Java Developer with a B.Sc. in Computer Science (7.9 CGPA) and
              currently pursuing my M.Sc. in Computer Science at Bharathidasan University.
            </p>
            <p>
              I bridge backend reliability in{" "}
              <strong className="text-[var(--text)]">
                Java, Spring Boot, MySQL, and MongoDB
              </strong>{" "}
              with crisp, accessible front-end experiences in{" "}
              <strong className="text-[var(--text)]">
                React, Next.js, and Tailwind CSS
              </strong>
              . Whether shipping an AI resume verification pipeline or an HRMS dashboard, I
              focus on maintainable architecture and measurable user impact.
            </p>
          </div>

          <div className="mt-8">
            <MagneticButton>
              <a
                href={withBasePath(SITE_CONFIG.resumeUrl)}
                download="Jeevanandham_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-md shadow-[var(--accent)]/20 transition-opacity hover:opacity-90"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                Download Resume (PDF)
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Right: Full Stack Focus Spec Card (no duplicate photo, theme-colored border) */}
        <div className="lg:col-span-5">
          <div className="card-surface rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-elevated)] p-6">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">

                  Full Stack Focus

                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  Open to Work
                </p>
              </div>
              <span className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                M.Sc. CS
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {FOCUS_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[var(--text)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3 Count-Up Stat Blocks */}
      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="card-surface rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-elevated)] p-6"
          >
            <p className="font-display text-3xl font-extrabold tracking-tight text-[var(--accent)] sm:text-4xl">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm font-semibold text-[var(--text)]">
              {stat.label}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">{stat.detail}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
