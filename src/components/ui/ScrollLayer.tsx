"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";

/**
 * Scroll-linked layer for the top of the page (the hero). Over the first
 * screen of scrolling it can drift down (parallax), zoom slightly, and fade.
 * Reduced motion: no movement.
 */
export function ScrollLayer({
  children,
  className,
  drift = 0,
  zoom = 1,
  fade = false,
  lift = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Pixels to move down over one screen of scroll (parallax). */
  drift?: number;
  /** Scale reached after one screen of scroll. */
  zoom?: number;
  /** Fade out as the page scrolls. */
  fade?: boolean;
  /** Pixels to move up over one screen of scroll. */
  lift?: number;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const end = typeof window === "undefined" ? 900 : window.innerHeight;
  const y = useTransform(scrollY, [0, end], reduce ? [0, 0] : [0, drift - lift]);
  const scale = useTransform(scrollY, [0, end], reduce ? [1, 1] : [1, zoom]);
  const opacity = useTransform(scrollY, [0, end * 0.35], reduce || !fade ? [1, 1] : [1, 0]);
  return (
    <motion.div style={{ y, scale, opacity }} className={className}>
      {children}
    </motion.div>
  );
}
