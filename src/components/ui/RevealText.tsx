"use client";

import { motion, type Variants } from "motion/react";
import type { ElementType } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const word: Variants = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

/**
 * Heading whose words rise into view from behind a mask as it scrolls in.
 * Screen readers get the plain text. Reduced motion: MotionConfig in Providers.
 */
export function RevealText({
  text,
  as = "h2",
  id,
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  className?: string;
}) {
  const Tag = motion[as] as ElementType;
  const words = text.split(" ");
  return (
    <Tag
      id={id}
      aria-label={text}
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span variants={word} className="inline-block">
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
