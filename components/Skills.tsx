"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SKILL_GROUPS } from "@/lib/config";
import { SectionWrapper } from "./SectionWrapper";
import { SkillIcon } from "./SkillIcon";

/**
 * Categorized Skills grid (Frontend / Backend / Tools) with crisp SVG logos,
 * staggered scroll reveal, and subtle hover scale.
 */
export function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="skills" ariaLabelledBy="skills-heading">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Technical Stack
        </p>
        <h2
          id="skills-heading"
          className="font-display heading-section mt-3 font-bold text-[var(--text)]"
        >
          Tools &amp; technologies I ship with.
        </h2>
      </div>

      <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-3 md:gap-6">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="card-surface flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6"
          >
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              {group.category}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {group.description}
            </p>

            <motion.ul
              initial={shouldReduceMotion ? undefined : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={{ once: true, amount: "some" }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.04 },
                },
              }}
              className="mt-5 flex flex-wrap gap-2.5 border-t border-[var(--border)] pt-5"
            >
              {group.items.map((skill) => (
                <motion.li
                  key={skill.name}
                  variants={
                    shouldReduceMotion
                      ? undefined
                      : {
                          hidden: { opacity: 0, y: 8 },
                          visible: { opacity: 1, y: 0 },
                        }
                  }
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  transition={{ type: "spring", stiffness: 350, damping: 24 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-accent)] hover:bg-[var(--accent-soft)]"
                >
                  <SkillIcon name={skill.icon} />
                  <span>{skill.name}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
