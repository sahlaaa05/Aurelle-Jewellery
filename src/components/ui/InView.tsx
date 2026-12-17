"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Fades content up as it scrolls into view, once. Used on every section so the
 * page reads as one continuous flow. Reduced motion: MotionConfig in Providers.
 */
export function InView({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
