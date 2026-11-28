"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG, withBasePath } from "@/lib/config";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Sticky editorial header with backdrop blur and active-section pill indicator.
 * Hides on scroll-down and reveals on scroll-up for distraction-free reading.
 */
export function Header() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));

    const handleEdgeScroll = () => {
      if (window.scrollY < 80) {
        setActiveSection("home");
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection("contact");
      }
    };

    window.addEventListener("scroll", handleEdgeScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleEdgeScroll);
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 16);

    if (latest > 100 && latest > previous && !mobileOpen) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      animate={shouldReduceMotion ? undefined : { y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${scrolled
        ? "border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] shadow-sm backdrop-blur-md"
        : "bg-transparent"
        }`}
    >
      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-5 sm:px-8">
        {/* Left: Logo + Name */}
        <a
          href="#"
          aria-label={`${SITE_CONFIG.fullName} — Back to top`}
          className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-[var(--text)] transition-colors hover:text-[var(--accent)]"
        >

          <span className="font-extrabold text-[var(--accent)]">
            {SITE_CONFIG.name}
          </span>
        </a>

        {/* Center: Desktop Navigation with sliding active view-position pill */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/85 p-1 backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative z-10 inline-block rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-[var(--bg)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : "nav-active-pill"}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--text)] shadow-sm"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Theme Toggle + Resume CTA */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <a
            href={withBasePath(SITE_CONFIG.resumeUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-semibold text-[var(--accent-contrast)] shadow-sm shadow-[var(--accent)]/25 transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-[var(--border)] bg-[var(--bg)] px-5 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-xl px-3 py-2 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--text)] font-semibold text-[var(--bg)]"
                        : "text-[var(--text)] hover:text-[var(--accent)]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href={withBasePath(SITE_CONFIG.resumeUrl)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)]"
              >
                Download Resume
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </motion.header>
  );
}
