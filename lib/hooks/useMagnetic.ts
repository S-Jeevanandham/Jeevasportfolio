"use client";

import { useRef, useCallback } from "react";
import { useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Provides subtle spring-based magnetic cursor attraction for buttons and links.
 * Automatically disabled when prefers-reduced-motion is enabled.
 */
export function useMagnetic(strength = 0.28) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.5 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (shouldReduceMotion || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const offsetX = e.clientX - (rect.left + rect.width / 2);
      const offsetY = e.clientY - (rect.top + rect.height / 2);
      rawX.set(offsetX * strength);
      rawY.set(offsetY * strength);
    },
    [rawX, rawY, shouldReduceMotion, strength]
  );

  const onMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return { ref, x, y, onMouseMove, onMouseLeave };
}
