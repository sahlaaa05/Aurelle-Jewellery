import type { Category } from "@/data/types";
import { JewelleryIcon } from "./JewelleryIcon";

type Tone = "cream" | "blush" | "clay";

const tones: Record<Tone, string> = {
  cream: "bg-cream text-stone/50",
  blush: "bg-blush text-stone/40",
  clay: "bg-clay text-white/25",
};

/**
 * Neutral stand-in for a photo until real images arrive. Fills its parent;
 * the parent sets the aspect ratio.
 */
export function Placeholder({
  tone = "cream",
  category,
  label,
}: {
  tone?: Tone;
  category?: Category;
  label?: string;
}) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`absolute inset-0 flex items-center justify-center ${tones[tone]}`}
    >
      {category ? <JewelleryIcon category={category} className="h-1/3 w-1/3" /> : null}
    </div>
  );
}
