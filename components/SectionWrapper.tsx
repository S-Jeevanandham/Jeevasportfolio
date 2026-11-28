"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SectionWrapperProps {
  id?: string;
  children: ReactNode;
  className?: string;
  ariaLabelledBy?: string;
}

/**
 * Consistent editorial section container (max-w 1200px) with
 * scroll-triggered fade + slide-up reveal (whileInView, once: true).
 */
export function SectionWrapper({
  id,
  children,
  className = "",
  ariaLabelledBy,
}: SectionWrapperProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      aria-labelledby={ariaLabelledBy}
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mx-auto w-full max-w-container px-5 py-20 sm:px-8 sm:py-28 ${className}`}
    >
      {children}
    </motion.section>
  );
}
