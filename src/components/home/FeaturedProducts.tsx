import { getFeaturedProducts } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { InView } from "@/components/ui/InView";
import { SectionIntro } from "./SectionIntro";

export function FeaturedProducts() {
  const products = getFeaturedProducts(4);
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="essentials-title" className="container-site section-gap">
      <SectionIntro
        id="essentials-title"
        title="Shop essentials"
        link={{ href: "/shop", label: "View all pieces" }}
      />
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:gap-y-12 lg:mt-14 lg:grid-cols-4 lg:gap-x-8">
        {products.map((p, i) => (
          <InView as="li" key={p.id} delay={i * 0.08}>
            <ProductCard product={p} />
          </InView>
        ))}
      </ul>
    </section>
  );
}
