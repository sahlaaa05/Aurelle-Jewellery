"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { getCollection } from "@/lib/collections";
import { useIsDesktop } from "@/lib/useMediaQuery";
import { SectionIntro } from "./SectionIntro";

const EASE = [0.22, 1, 0.36, 1] as const;

/** The two collections featured on the homepage (data lives in src/data/collections.ts). */
const collections = ["nocturne", "pave"].map((slug) => {
  const c = getCollection(slug)!;
  return { name: c.name, text: c.summary, href: `/collections/${c.slug}`, image: c.image };
});

/* ---------- Text: name rises letter by letter, then copy, then the link draws its line ---------- */

const nameVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};
const letterVariants: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: EASE } }),
};
const lineDraw: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1, delay: 0.75, ease: EASE } },
};

function CollectionText({
  name,
  text,
  href,
  className = "",
}: {
  name: string;
  text: string;
  href: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      <motion.h3
        variants={nameVariants}
        aria-label={name}
        className="flex font-serif text-[48px] font-normal italic leading-none sm:text-[56px] lg:text-[80px]"
      >
        {name.split("").map((ch, i) => (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] pr-[0.02em]">
            <motion.span variants={letterVariants} className="inline-block">
              {ch}
            </motion.span>
          </span>
        ))}
      </motion.h3>
      <motion.p custom={0.35} variants={fadeUp} className="mt-4 max-w-sm text-base leading-relaxed text-stone">
        {text}
      </motion.p>
      <motion.div custom={0.55} variants={fadeUp} className="mt-7">
        <Link href={href} className="label-caps group relative inline-flex items-center gap-3 pb-2 font-medium">
          <span className="transition-colors duration-500 group-hover:text-bronze">View the collection</span>
          <ArrowRight
            size={16}
            strokeWidth={1.4}
            aria-hidden
            className="transition-transform duration-500 ease-quiet group-hover:translate-x-1.5 group-hover:text-bronze"
          />
          <motion.span
            variants={lineDraw}
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-ink transition-colors duration-500 group-hover:bg-bronze"
          />
        </Link>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Image: curtain reveal, zoom settle, inner parallax, gentle zoom on hover ---------- */

function CollectionImage({
  src,
  alt,
  href,
  name,
  progress,
  frameY,
  className = "",
}: {
  src: string;
  alt: string;
  href: string;
  name: string;
  progress: MotionValue<number>;
  frameY: MotionValue<number>;
  className?: string;
}) {
  const reduce = useReducedMotion();
  // Image drifts inside its frame (slower than the page) for depth.
  const innerY = useTransform(progress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    // The in-view trigger lives on this unclipped wrapper: an element whose own
    // clip-path starts fully closed never counts as visible.
    <motion.div
      style={{ y: frameY }}
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        variants={{
          // Same radius as rounded-tile, so the clip edge and the corners line up exactly.
          hidden: { clipPath: "inset(100% 0% 0% 0% round 6px)" },
          show: { clipPath: "inset(0% 0% 0% 0% round 6px)", transition: { duration: 1.4, ease: EASE } },
        }}
        className="relative aspect-[4/5] overflow-hidden rounded-tile"
      >
        <Link
          href={href}
          aria-label={`View the ${name} collection`}
          className="group absolute inset-0 block"
        >
          <motion.div
            variants={{
              hidden: { scale: 1.25 },
              show: { scale: 1, transition: { duration: 1.8, ease: EASE } },
            }}
            className="absolute inset-0"
          >
            <motion.div style={{ y: innerY }} className="absolute -inset-y-[7%] inset-x-0">
              <Image
                src={src}
                alt={alt}
                fill
                quality={90}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-1000 ease-quiet group-hover:scale-[1.04]"
              />
            </motion.div>
          </motion.div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

/** Two overlapping editorial photos with layered reveal and parallax (Ref D). */
export function CollectionsShowcase() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Photos drift at different speeds on desktop only; on phones they sit still in a simple stack.
  const desktop = useIsDesktop();
  const still = reduce || !desktop;
  const yA = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [40, -40]);
  const yB = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [120, -80]);
  const [a, b] = collections;

  return (
    <section ref={ref} aria-labelledby="collections-title" className="container-site section-gap">
      <SectionIntro
        id="collections-title"
        title="Stories in gold and stone"
        link={{ href: "/collections", label: "All collections" }}
      />

      {/* Desktop: overlapping collage. Mobile: stacked. */}
      <div className="mt-10 flex flex-col md:grid md:grid-cols-2 md:items-center md:gap-x-10 md:gap-y-16 lg:mt-20 lg:grid-cols-12 lg:items-stretch lg:gap-x-6 lg:gap-y-0">
        <CollectionImage
          {...a.image}
          href={a.href}
          name={a.name}
          progress={scrollYProgress}
          frameY={yA}
          className="order-1 lg:order-none lg:col-span-5 lg:col-start-2"
        />
        <CollectionText {...a} className="order-2 mt-6 md:mt-0 lg:order-none lg:col-span-5 lg:col-start-8 lg:mt-10" />

        <CollectionText
          {...b}
          className="order-4 mt-6 md:order-3 md:mt-0 lg:order-none lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-end lg:pb-16 lg:pl-[8%]"
        />
        <CollectionImage
          {...b.image}
          href={b.href}
          name={b.name}
          progress={scrollYProgress}
          frameY={yB}
          className="relative z-10 order-3 mt-16 md:order-4 md:mt-0 lg:order-none lg:col-span-5 lg:col-start-6 lg:row-start-2 lg:-mt-[15vw]"
        />
      </div>
    </section>
  );
}
