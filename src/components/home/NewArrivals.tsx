import { getNewProducts } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { InView } from "@/components/ui/InView";
import { SectionIntro } from "./SectionIntro";
import { Carousel } from "./Carousel";

export function NewArrivals() {
  const products = getNewProducts(8);
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="new-title" className="container-site section-gap">
      <SectionIntro
        id="new-title"
        title="New this season"
        link={{ href: "/shop?filter=new", label: "Shop new pieces" }}
      />
      <div>
        <Carousel label="New arrivals">
          {products.map((p, i) => (
            <InView key={p.id} delay={Math.min(i, 3) * 0.08}>
              <ProductCard product={p} sizes="(min-width: 1024px) 22vw, 60vw" />
            </InView>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
