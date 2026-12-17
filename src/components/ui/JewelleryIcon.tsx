import type { Category } from "@/data/types";

/** Thin line icons for each category, drawn for this site (Ref B style). */
const paths: Record<Category, React.ReactNode> = {
  rings: (
    <>
      <circle cx="24" cy="29" r="11" />
      <circle cx="24" cy="29" r="8.5" />
      <path d="M19.5 14 24 9l4.5 5-4.5 4.5z" />
      <path d="M19.5 14h9" />
    </>
  ),
  earrings: (
    <>
      <path d="M14 6a3 3 0 0 1 3 3v6" />
      <circle cx="17" cy="21" r="5" />
      <circle cx="17" cy="31" r="2.5" />
      <path d="M31 6a3 3 0 0 1 3 3v6" />
      <circle cx="34" cy="21" r="5" />
      <circle cx="34" cy="31" r="2.5" />
    </>
  ),
  bracelets: (
    <>
      <ellipse cx="24" cy="25" rx="16" ry="9" />
      <ellipse cx="24" cy="25" rx="12.5" ry="6" />
      <circle cx="24" cy="16" r="1.5" />
    </>
  ),
  bridal: (
    <>
      <circle cx="19" cy="28" r="9" />
      <circle cx="29" cy="28" r="9" />
      <path d="M16 15.5 19 12l3 3.5-3 3z" />
    </>
  ),
  watches: (
    <>
      <circle cx="24" cy="24" r="9" />
      <path d="M24 19v5l3 2" />
      <path d="M19 16.5 20 8h8l1 8.5M19 31.5l1 8.5h8l1-8.5" />
    </>
  ),
  necklaces: (
    <>
      <path d="M8 7c0 12 7 20 16 20s16-8 16-20" />
      <path d="M24 27v3" />
      <path d="M24 30l-4 5 4 6 4-6z" />
    </>
  ),
};

export function JewelleryIcon({
  category,
  className = "h-10 w-10",
}: {
  category: Category;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[category]}
    </svg>
  );
}
