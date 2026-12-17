import Image from "next/image";
import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollLayer } from "@/components/ui/ScrollLayer";
import { HeroProductCard } from "./HeroProductCard";

/**
 * Full-bleed, full-height photo hero (Ref E). Text sits in the upper left so
 * the jewellery across the lower right stays fully visible; the spotlight card
 * sits bottom right on wide screens. Pulled up under the sticky header.
 */
export function Hero() {
  const featured = getFeaturedProducts(8);
  const spotlight = featured.find((p) => p.category === "necklaces") ?? featured[0];

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative -mt-[72px] h-svh min-h-[600px] overflow-hidden bg-ink text-white md:h-[min(112vw,100svh)] lg:-mt-20 lg:h-svh lg:min-h-[600px] xl:h-[min(100svh,64vw)] xl:min-h-[700px]"
    >
      {/* Photo: full bleed on every screen size. Drifts and zooms gently on scroll. */}
      <ScrollLayer
        drift={140}
        zoom={1.08}
        className="absolute inset-0"
      >
      <Reveal className="absolute inset-0">
        <Image
          src="/assets/hero.gif"
          alt="Gold stud earrings, a ring and a pendant necklace resting on grey stone in a beam of light"
          fill
          unoptimized
          preload
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[77%_50%] md:object-[70%_50%] lg:object-[62%_50%]"
        />
      </Reveal>
      </ScrollLayer>

      {/* Scrims: header strip and the text corner only, so the photo stays bright */}
      <div className="absolute inset-x-0 top-0 hidden h-40 bg-linear-to-b from-ink/50 to-transparent md:block" aria-hidden />
      <div className="absolute inset-0 hidden bg-linear-to-br from-ink/65 via-ink/15 via-45% to-transparent md:block" aria-hidden />

      {/* Phones: text centred in the middle of the hero, over the photo. Tablets: left, near the top. Desktop: left, vertically centred. */}
      <ScrollLayer lift={60} fade className="relative h-full">
      <div className="relative flex h-full items-stretch justify-center px-5 pb-[9svh] pt-[max(104px,15svh)] sm:px-8 md:items-start md:justify-start md:pt-[150px] lg:items-center lg:px-12 lg:pb-10 lg:pt-20">
        <div className="flex h-full max-w-[620px] flex-col items-center gap-5 text-center md:h-auto [text-shadow:0_1px_14px_rgb(0_0_0/0.45)] md:[text-shadow:none] sm:gap-6 md:items-start md:text-left lg:gap-7">
          {/* Phones: headline and line anchored so the line ends just above the ring (ring top sits at about 58% of the hero). */}
          <div className="absolute inset-x-5 bottom-[47%] flex flex-col items-center gap-5 sm:inset-x-8 sm:gap-6 md:static md:items-start lg:gap-7">
          <Reveal delay={0.2}>
            <h1
              id="hero-title"
              className="font-serif text-[40px] font-normal leading-[1] tracking-[-0.01em] sm:text-[56px] lg:text-[72px] xl:text-[84px]"
            >
              Fine jewellery
              <br />
              for every day
            </h1>
          </Reveal>
          <Reveal delay={0.35}>
            <p className="mx-auto max-w-[19rem] text-balance text-[15px] leading-relaxed text-white/85 sm:max-w-[26rem] md:mx-0 sm:text-base lg:text-[17px]">
              Simple rings, earrings, bracelets and necklaces.
            </p>
          </Reveal>
          </div>
          {/* Phones: button starts just below the ring (about 80% down the hero). */}
          <Reveal delay={0.5} className="absolute inset-x-5 top-[80%] flex flex-wrap items-center justify-center gap-3 [text-shadow:none] sm:inset-x-8 md:static md:justify-start md:pt-2">
            <Link
              href="/shop"
              className="label-caps inline-flex min-h-12 items-center rounded-full bg-white px-7 font-medium text-ink transition-colors duration-500 hover:bg-ivory"
            >
              Shop now
            </Link>
            <Link
              href="/shop?filter=new"
              className="label-caps hidden min-h-12 items-center rounded-full border border-white/60 px-7 font-medium text-white transition-colors duration-500 hover:border-white hover:bg-white/10 sm:inline-flex"
            >
              New in
            </Link>
          </Reveal>
        </div>
      </div>
      </ScrollLayer>

      {spotlight ? (
        <ScrollLayer lift={50} fade className="absolute bottom-10 right-12 hidden xl:block">
          <Reveal delay={0.75}>
            <HeroProductCard product={spotlight} />
          </Reveal>
        </ScrollLayer>
      ) : null}
    </section>
  );
}
