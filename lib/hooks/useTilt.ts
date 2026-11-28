"use client";

import { useRef, useCallback } from "react";
import { useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Provides subtle 3D spring-based tilt (rotateX / rotateY) on pointer hover.
 * Automatically disabled when prefers-reduced-motion is enabled.
 */
export function useTilt(maxTilt = 6) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 22 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (shouldReduceMotion || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rawRotateX.set(-py * maxTilt * 2);
      rawRotateY.set(px * maxTilt * 2);
    },
    [maxTilt, rawRotateX, rawRotateY, shouldReduceMotion]
  );

  const onMouseLeave = useCallback(() => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }, [rawRotateX, rawRotateY]);

  return { ref, rotateX, rotateY, onMouseMove, onMouseLeave };
}
