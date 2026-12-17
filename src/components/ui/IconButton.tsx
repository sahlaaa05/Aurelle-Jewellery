import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "relative inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-500 hover:bg-cream";

export function IconButton({
  label,
  className = "",
  ...props
}: ComponentProps<"button"> & { label: string }) {
  return <button type="button" aria-label={label} className={`${base} ${className}`} {...props} />;
}

export function IconLink({
  href,
  label,
  children,
  className = "",
}: {
  href: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} aria-label={label} className={`${base} ${className}`}>
      {children}
    </Link>
  );
}
