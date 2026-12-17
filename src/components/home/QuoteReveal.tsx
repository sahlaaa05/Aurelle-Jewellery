"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { siteConfig } from "@/config/site";
import { ArrowLink } from "@/components/ui/ArrowLink";

const PHOTO = {
  src: "/assets/quote-rings.jpg",
  alt: "Rose gold engagement ring and faceted wedding band resting on cream paper",
};

/** Quote lines, each kept together on wide screens. */
const QUOTE_LINES = [
  "Not made to be noticed, but to be kept.",
  "Worn quietly through ordinary days,",
  "until it becomes a part of you.",
];

/** One word coming into focus: faint and soft, then sharp. */
function Word({ text, progress, range }: { text: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0, 1]);
  const blur = useTransform(progress, range, [8, 0]);
  const y = useTransform(progress, range, [10, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  return (
    <motion.span style={{ opacity, filter, y }} className="inline-block">
      {text}
    </motion.span>
  );
}

/**
 * Pinned full-screen scene. The photo starts in black and white and colour
 * blooms outward from the rings as you scroll. Once the photo is in full
 * colour, a short quote and an explore button appear on the paper below the
 * rings, with no backdrop.
 * Reduced motion: the finished state, not pinned.
 */
export function QuoteReveal() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));

  // The rings sit in the upper third of the photo.
  const centre = "52% 30%";
  const radius = useTransform(p, [0.04, 0.5], [0, 150]);
  const bloom = useMotionTemplate`circle(${radius}% at ${centre})`;
  // Gentle settle from a slight zoom towards the rings.
  const scale = useTransform(p, [0, 0.55], [1.1, 1]);

  const markOpacity = useTransform(p, [0.58, 0.66], [0, 1]);
  const signature = useTransform(p, [0.84, 0.9], [0, 1]);
  const cta = useTransform(p, [0.88, 0.95], [0, 1]);
  const ctaY = useTransform(p, [0.88, 0.95], [14, 0]);

  const lines = QUOTE_LINES.map((l) => l.split(" "));
  const total = lines.flat().length;
  let n = 0;
  const start = 0.62;
  const span = 0.22;

  return (
    <section ref={ref} aria-label="In our words" className={`relative bg-ivory ${reduce ? "" : "h-[300vh]"}`}>
      <div className={`${reduce ? "" : "sticky top-0"} h-svh overflow-hidden`}>
        <motion.div style={{ scale, transformOrigin: "52% 30%" }} className="absolute inset-0">
          {/* Black and white base */}
          <Image
            src={PHOTO.src}
            alt=""
            fill
            quality={90}
            sizes="100vw"
            className="object-cover object-[42%_50%] lg:object-[52%_50%] grayscale"
          />
          {/* Colour, revealed from the ring outward */}
          <motion.div style={{ clipPath: bloom }} className="absolute inset-0">
            <Image
              src={PHOTO.src}
              alt={PHOTO.alt}
              fill
              quality={90}
              sizes="100vw"
              className="object-cover object-[42%_50%] lg:object-[52%_50%]"
            />
          </motion.div>
        </motion.div>

        {/* Quote and button: on the open paper below the rings */}
        <div className="absolute inset-x-0 bottom-[5%] top-[50%] flex items-center justify-center px-6">
          <blockquote className="max-w-[300px] text-center text-ink sm:max-w-[440px] lg:max-w-[500px]">
            <motion.span
              style={{ opacity: markOpacity }}
              className="block font-serif text-[56px] leading-[0.6] text-bronze"
              aria-hidden
            >
              &ldquo;
            </motion.span>
            <p className="mt-3 font-serif text-[24px] font-normal italic leading-[1.3] sm:text-[28px] lg:text-[32px]">
              {lines.map((line, li) => (
                <span key={li} className="lg:block">
                  {line.map((w, wi) => {
                    const i = n++;
                    return (
                      <span key={wi}>
                        <Word
                          text={w}
                          progress={p}
                          range={[start + (i / total) * span, start + ((i + 1.8) / total) * span]}
                        />
                        {wi < line.length - 1 ? " " : null}
                      </span>
                    );
                  })}
                  {li < lines.length - 1 ? " " : null}
                </span>
              ))}
            </p>
            <motion.footer
              style={{ opacity: signature }}
              className="mt-6 flex items-center justify-center gap-4 text-[13px] uppercase tracking-[0.3em] text-stone"
            >
              <span className="h-px w-8 bg-stone/50" aria-hidden />
              {siteConfig.name}
              <span className="h-px w-8 bg-stone/50" aria-hidden />
            </motion.footer>
            <motion.div style={{ opacity: cta, y: ctaY }} className="mt-8 flex justify-center">
              <ArrowLink href="/shop">Explore the pieces</ArrowLink>
            </motion.div>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
