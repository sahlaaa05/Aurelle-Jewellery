import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "soft";

const base =
  "label-caps inline-flex min-h-11 items-center justify-center gap-2 rounded-button px-6 py-3 font-medium transition-colors duration-500 ease-quiet disabled:cursor-not-allowed disabled:opacity-40";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-white hover:bg-espresso",
  outline: "border border-ink/30 text-ink hover:border-ink hover:bg-espresso hover:text-white",
  soft: "bg-sage text-ink hover:bg-espresso hover:text-white",
};

export function buttonClasses(variant: Variant = "solid", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function Button({
  variant = "solid",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={buttonClasses(variant, className)} {...props} />;
}

export function ButtonLink({
  variant = "solid",
  className = "",
  href,
  children,
}: {
  variant?: Variant;
  className?: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClasses(variant, className)}>
      {children}
    </Link>
  );
}

/** Underlined text link, as used under editorial titles and the brand statement. */
export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-block border-b border-current pb-0.5 text-sm tracking-wide transition-opacity duration-500 hover:opacity-70 ${className}`}
    >
      {children}
    </Link>
  );
}
