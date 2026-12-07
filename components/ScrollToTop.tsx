"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

/**
 * Floating bottom-right action stack:
 * - Scroll-to-Top button (appears after scrolling past the Hero)
 * - Speech-bubble WhatsApp quick-chat button
 * Automatically hides when the Footer enters the viewport so it never covers
 * footer social icons or the footer's own Top button.
 */
export function ScrollToTop() {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolledPastHero(latest > 450);
  });

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {!footerVisible && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-4 right-3.5 z-50 flex flex-col items-center gap-2.5 sm:bottom-6 sm:right-6 sm:gap-3"
        >
          <AnimatePresence>
            {scrolledPastHero && (
              <motion.button
                type="button"
                onClick={handleClick}
                aria-label="Back to top"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-elevated)_45%,transparent)] text-[var(--text)] shadow-sm backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:h-11 sm:w-11"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>

          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full rounded-bl-[4px] border border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-elevated)_45%,transparent)] text-[#25D366] shadow-sm backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#25D366] active:scale-95 sm:h-12 sm:w-12"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.95-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.14.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
            </svg>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
