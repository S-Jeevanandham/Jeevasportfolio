"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { AnimatedText } from "./AnimatedText";
import { MagneticButton } from "./MagneticButton";
import { SpotlightStage } from "./SpotlightStage";

/**
 * Above-the-fold Hero section with CSS-only animated gradient mesh,
 * availability badge, word-by-word headline reveal, Spotlight Grid Stage,
 * aligned mobile/desktop CTAs, and a subtle transparent mouse scroll indicator.
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-20 pt-20 sm:pb-8 sm:pt-24"
    >
      {/* Subtle CSS-only animated gradient mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="animate-mesh-1 absolute -left-24 top-12 h-[420px] w-[420px] rounded-full opacity-25 blur-[110px]"
          style={{ background: "var(--accent)" }}
        />
        <div
          className="animate-mesh-2 absolute -right-24 bottom-12 h-[380px] w-[380px] rounded-full opacity-15 blur-[110px]"
          style={{ background: "var(--accent)" }}
        />
      </div>

      <div className="mx-auto my-auto w-full max-w-container px-5 py-2 sm:px-8 sm:py-4">
        <div className="hero-split-grid">
          {/* Text first in HTML for accessibility (left 60% on desktop, centered below image on <=768px) */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            {/* Availability badge */}
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="card-surface mb-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)] sm:mb-6"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {SITE_CONFIG.availability}
            </motion.div>

            {/* Headline: Name on line 1, colorful Role on line 2 */}
            <h1 className="font-display max-w-3xl text-[clamp(2.1rem,5vw,4.25rem)] font-extrabold leading-[1.06] tracking-tight text-[var(--text)]">
              <AnimatedText text={SITE_CONFIG.name} delay={0.08} />
            </h1>

            <motion.p
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="font-display mt-1.5 bg-gradient-to-r from-[var(--accent)] via-violet-500 to-fuchsia-500 bg-clip-text text-[clamp(1.2rem,2.6vw,2.15rem)] font-bold tracking-tight text-transparent sm:mt-2"
            >
              {SITE_CONFIG.role}
            </motion.p>

            {/* Subheadline */}
            <motion.p
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:mt-5 sm:text-lg"
            >
              {SITE_CONFIG.tagline} Currently pursuing an M.Sc. in Computer Science
              and crafting reliable, accessible products from database to pixel.
            </motion.p>

            {/* Primary & Ghost CTAs + GitHub & LinkedIn icons */}
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-6 flex w-full flex-wrap items-center justify-center gap-2.5 sm:mt-9 sm:gap-3.5 md:w-auto md:justify-start"
            >
              <MagneticButton>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] shadow-md shadow-[var(--accent)]/20 transition-transform active:scale-[0.98] sm:px-6 sm:py-3"
                >
                  View Work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  className="card-surface inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-6 sm:py-3"
                >
                  Hire Me
                </a>
              </MagneticButton>

              <div className="flex items-center gap-2 md:ml-1">
                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="card-surface inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="card-surface inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Profile Image Stage (right 40% on desktop, order: -1 above text on <=768px) */}
          <div className="hero-stage-col my-2 flex items-center justify-center md:my-0">
            <SpotlightStage />
          </div>
        </div>
      </div>

      {/* Centered Subtle Transparent Mouse Scroll Indicator */}
      <div className="mt-1 flex justify-center">
        <motion.a
          href="#about"
          aria-label="Scroll down to About section"
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          animate={shouldReduceMotion ? undefined : { opacity: 0.65 }}
          whileHover={shouldReduceMotion ? undefined : { opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          className="inline-flex flex-col items-center gap-1.5 rounded-full bg-transparent px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
        >
          <span
            aria-hidden="true"
            className="relative flex h-8 w-5 justify-center rounded-full border-2 border-current/70 bg-transparent p-1"
          >
            <motion.span
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, 8, 0], opacity: [1, 0.25, 1] }
              }
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-1.5 w-1 rounded-full bg-[var(--accent)]"
            />
          </span>
          <span className="opacity-80">Scroll</span>
        </motion.a>
      </div>
    </section>
  );
}
