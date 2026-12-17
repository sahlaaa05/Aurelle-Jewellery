"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Horizontal scroll row with round side arrows (Ref B). Swipe and keyboard scroll work natively. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "absolute top-[calc(50%-3.5rem)] z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ivory text-ink transition-opacity duration-500 hover:border-ink disabled:opacity-0 lg:flex";

  return (
    <div className="relative mt-10 lg:mt-14" role="region" aria-roledescription="carousel" aria-label={label}>
      <button
        type="button"
        aria-label="Previous"
        className={`${arrow} -left-5`}
        disabled={atStart}
        onClick={() => scroll(-1)}
      >
        <ChevronLeft size={20} strokeWidth={1.4} aria-hidden />
      </button>
      <ul
        ref={track}
        onScroll={update}
        tabIndex={0}
        aria-label={`${label}, scroll sideways for more`}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 lg:mx-0 lg:scroll-px-0 lg:gap-6 lg:px-0"
      >
        {Children.map(children, (child) => (
          <li className="w-[62%] shrink-0 snap-start sm:w-[40%] lg:w-[calc((100%-4.5rem)/4)]">{child}</li>
        ))}
      </ul>
      <button
        type="button"
        aria-label="Next"
        className={`${arrow} -right-5`}
        disabled={atEnd}
        onClick={() => scroll(1)}
      >
        <ChevronRight size={20} strokeWidth={1.4} aria-hidden />
      </button>
    </div>
  );
}
