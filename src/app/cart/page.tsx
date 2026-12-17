import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shop/PageHeader";
import { RevealText } from "@/components/ui/RevealText";
import { InView } from "@/components/ui/InView";
import { CartView } from "@/components/shop/CartView";

export const metadata: Metadata = {
  title: "Your bag",
  description: "Review the pieces in your bag.",
};

export default function CartPage() {
  return (
    <div className="container-site pb-24 pt-8 lg:pb-32 lg:pt-12">
      <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Bag" }]} />
      <RevealText
        as="h1"
        text="Your bag"
        className="mb-10 mt-8 font-serif text-[44px] font-normal leading-none lg:mb-14 lg:mt-10 lg:text-[68px]"
      />
      <InView delay={0.1}>
        <CartView />
      </InView>
    </div>
  );
}
