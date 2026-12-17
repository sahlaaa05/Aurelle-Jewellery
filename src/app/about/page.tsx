import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/shop/PageHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { InView } from "@/components/ui/InView";

export const metadata: Metadata = {
  title: "Our story",
  description: `Why ${siteConfig.name} makes simple jewellery for every day.`,
};

/*
 * PLACEHOLDER COPY: general and claim-free on purpose. Replace with the real
 * story (founder, where and how pieces are made, materials) before launch.
 */
const principles = [
  {
    title: "Simple shapes",
    text: "Clean lines and quiet details, so each piece works with what you already own.",
  },
  {
    title: "Made to be worn",
    text: "Designed for ordinary days as much as special ones: comfortable, easy to put on, easy to keep on.",
  },
  {
    title: "Kept for years",
    text: "We would rather you own a few pieces you love than many you forget. Look after them and they will last.",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="container-site pt-8 lg:pt-12">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Our story" }]} />
        <InView>
          <h1 className="mt-8 max-w-4xl font-serif text-[52px] font-normal leading-[1.02] lg:mt-12 lg:text-[96px]">
            Jewellery for the <em className="italic">everyday</em>
          </h1>
        </InView>
      </div>

      <div className="container-site mt-10 lg:mt-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-tile bg-cream sm:aspect-[21/9]">
          <Image
            src="/assets/quote-ring.jpg"
            alt="Halo ring in an ivory velvet box on a linen card, with blossom and blush ribbon"
            fill
            quality={90}
            loading="eager"
            sizes="100vw"
            className="object-cover object-[57%_50%]"
          />
        </div>
      </div>

      <section className="container-site section-gap grid gap-10 lg:grid-cols-12 lg:gap-8">
        <InView className="lg:col-span-5">
          <p className="font-serif text-[32px] leading-[1.15] lg:text-[44px]">
            Pieces you put on in the morning and forget to take off at night.
          </p>
        </InView>
        <InView delay={0.15} className="space-y-5 text-base leading-relaxed text-stone lg:col-span-6 lg:col-start-7 lg:text-[17px]">
          <p>
            {siteConfig.name} started with a simple idea: the jewellery we love most is rarely the
            loudest. It is the ring that becomes part of your hand, the chain you stop noticing, the
            studs you wear without thinking.
          </p>
          <p>
            So we make rings, earrings, bracelets and necklaces in quiet, considered shapes. Each piece
            is designed to sit easily with everything else, to layer and stack, and to feel right on
            an ordinary Tuesday as much as on a special day.
          </p>
        </InView>
      </section>

      <section aria-labelledby="principles-title" className="border-y border-line bg-cream/50">
        <div className="container-site section-gap">
          <h2 id="principles-title" className="font-serif text-[40px] font-normal leading-tight lg:text-[60px]">
            What we care about
          </h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 lg:mt-16 lg:gap-12">
            {principles.map((p, i) => (
              <InView as="li" key={p.title} delay={i * 0.1} className="border-t border-ink/15 pt-6">
                <p className="text-sm text-stone">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-serif text-[30px] leading-tight">{p.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-stone">{p.text}</p>
              </InView>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site section-gap grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <InView className="grid grid-cols-2 gap-4 lg:col-span-6">
          <div className="relative aspect-[3/4] overflow-hidden rounded-tile bg-cream">
            <Image src="/assets/img1.jpg" alt="Gold ring with a halo stone resting on a white flower" fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover" />
          </div>
          <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-tile bg-cream">
            <Image src="/assets/img6.jpg" alt="Gold pavé hoops hanging from bare branches" fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover" />
          </div>
        </InView>
        <InView delay={0.15} className="lg:col-span-5 lg:col-start-8">
          <h2 className="font-serif text-[36px] leading-tight lg:text-[52px]">Find your everyday piece</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-stone lg:text-[17px]">
            Start with one piece you will wear every day, then build around it.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ArrowLink href="/shop">Shop all</ArrowLink>
            <ArrowLink href="/collections">Collections</ArrowLink>
          </div>
        </InView>
      </section>
    </>
  );
}
