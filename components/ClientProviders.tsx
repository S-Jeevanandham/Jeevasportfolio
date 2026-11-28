"use client";

import { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { useLenis } from "@/lib/hooks/useLenis";

/**
 * Client-side runtime wrapper: initializes Lenis smooth scroll and
 * respects prefers-reduced-motion globally via MotionConfig.
 */
export function ClientProviders({ children }: { children: ReactNode }) {
  useLenis();

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
