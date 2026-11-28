"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { EDUCATION } from "@/lib/config";
import { SectionWrapper } from "./SectionWrapper";

/**
 * Vertical Education & Training timeline with an animated progress line
 * that draws down as the user scrolls through the section.
 */
export function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <SectionWrapper id="education" ariaLabelledBy="education-heading">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Academic Background
        </p>
        <h2
          id="education-heading"
          className="font-display heading-section mt-3 font-bold text-[var(--text)]"
        >
          Education &amp; technical training.
        </h2>
      </div>

      <div ref={containerRef} className="relative mt-12 pl-7 sm:pl-10">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2.5 top-2 w-px bg-[var(--border)] sm:left-3.5"
        />

        {/* Animated scroll-driven progress line */}
        <motion.div
          aria-hidden="true"
          style={
            shouldReduceMotion
              ? { scaleY: 1 }
              : { scaleY, transformOrigin: "top" }
          }
          className="absolute bottom-2 left-2.5 top-2 w-px bg-[var(--accent)] sm:left-3.5"
        />

        <ol className="space-y-8">
          {EDUCATION.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, x: -12 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="card-surface relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-7 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] sm:-left-[33px]"
              />

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[var(--text)]">
                  {item.role}
                </h3>
                <span className="text-xs font-semibold text-[var(--accent)]">
                  {item.period}
                </span>
              </div>

              <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                {item.organization} · {item.location}
              </p>

              <p className="mt-3 text-sm text-[var(--text-muted)]">
                {item.summary}
              </p>

              <p className="mt-4 inline-block rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold text-[var(--text)]">
                {item.metric}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
}
