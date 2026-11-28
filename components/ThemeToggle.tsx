"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/hooks/useTheme";

/**
 * Accessible sun/moon theme toggle button with smooth icon morph/rotation
 * and View Transitions API circular reveal from the button center.
 */
export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const isDark = theme === "dark";

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onClick={() => toggleTheme(buttonRef.current)}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.88 }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
    >
      {mounted ? (
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="sun"
              initial={shouldReduceMotion ? undefined : { rotate: -90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { rotate: 90, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center justify-center"
            >
              <Sun className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={shouldReduceMotion ? undefined : { rotate: 90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { rotate: -90, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center justify-center"
            >
              <Moon className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      ) : (
        <span className="h-4 w-4" aria-hidden="true" />
      )}
    </motion.button>
  );
}
