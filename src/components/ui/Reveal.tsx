import type { CSSProperties, ReactNode } from "react";

/**
 * Gentle fade-up on load, in pure CSS so content is visible even before
 * JavaScript runs. Reduced motion is handled globally in globals.css.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={`animate-reveal ${className}`}
      style={{ animationDelay: `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
