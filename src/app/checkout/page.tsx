import type { Metadata } from "next";
import { PageHeader } from "@/components/shop/PageHeader";
import { CheckoutView } from "@/components/shop/CheckoutView";
import { InView } from "@/components/ui/InView";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Enter your delivery details.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Bag", href: "/cart" }, { label: "Checkout" }]}
        title="Checkout"
      />
      <div className="container-site pb-24 lg:pb-32">
        <InView delay={0.1}>
          <CheckoutView />
        </InView>
      </div>
    </>
  );
}
