"use client";

import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "jeeva-portfolio-theme";

/**
 * Manages light/dark theme state on <html> via `data-theme`,
 * persists to localStorage, and animates transitions with the
 * View Transitions API circular reveal (falling back to a 300ms CSS fade).
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    setTheme(current);
    setMounted(true);
  }, []);

  const applyTheme = useCallback((next: Theme) => {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    setTheme(next);
  }, []);

  const toggleTheme = useCallback(
    (originEl?: HTMLElement | null) => {
      const next: Theme = theme === "dark" ? "light" : "dark";
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
        };
      };

      // Use View Transitions API circular reveal when supported and motion is allowed
      if (
        !prefersReducedMotion &&
        typeof docWithTransition.startViewTransition === "function"
      ) {
        const rect = originEl?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const y = rect ? rect.top + rect.height / 2 : 0;
        const maxRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        const transition = docWithTransition.startViewTransition(() => {
          applyTheme(next);
        });

        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${maxRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 620,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {
            // Transition aborted; theme is already applied
          });
        return;
      }

      // Smooth 450ms color transition fallback
      if (!prefersReducedMotion) {
        document.documentElement.classList.add("theme-transitioning");
        applyTheme(next);
        window.setTimeout(() => {
          document.documentElement.classList.remove("theme-transitioning");
        }, 460);
      } else {
        applyTheme(next);
      }
    },
    [applyTheme, theme]
  );

  return { theme, mounted, toggleTheme };
}
