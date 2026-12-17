import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shop/PageHeader";
import { RevealText } from "@/components/ui/RevealText";
import { WishlistView } from "@/components/shop/WishlistView";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Pieces you have saved for later.",
};

export default function WishlistPage() {
  return (
    <div className="container-site pb-24 pt-8 lg:pb-32 lg:pt-12">
      <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      <RevealText
        as="h1"
        text="Wishlist"
        className="mb-10 mt-8 font-serif text-[44px] font-normal leading-none lg:mb-14 lg:mt-10 lg:text-[68px]"
      />
      <WishlistView />
    </div>
  );
}
