import type { ReactNode } from "react";

type Tone = "new" | "muted";

const tones: Record<Tone, string> = {
  new: "bg-bronze text-white",
  muted: "bg-white text-stone",
};

export function Badge({ tone = "new", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-block rounded-[2px] px-2 py-1 text-[12px] font-medium uppercase leading-none tracking-[0.12em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
