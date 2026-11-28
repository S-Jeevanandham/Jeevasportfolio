"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { useMagnetic } from "@/lib/hooks/useMagnetic";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Wraps interactive CTAs with subtle spring-based magnetic cursor pull.
 */
export function MagneticButton({
  children,
  className = "",
  strength = 0.25,
}: MagneticButtonProps) {
  const { ref, x, y, onMouseMove, onMouseLeave } = useMagnetic(strength);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
