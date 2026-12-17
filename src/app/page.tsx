import { Hero } from "@/components/home/Hero";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { CollectionsShowcase } from "@/components/home/CollectionsShowcase";
import { QuoteReveal } from "@/components/home/QuoteReveal";
import { NewArrivals } from "@/components/home/NewArrivals";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <FeaturedProducts />
      <CollectionsShowcase />
      <QuoteReveal />
      <NewArrivals />
    </>
  );
}
