import type { Metadata } from "next";
import { PageHeader } from "@/components/shop/PageHeader";
import { AccountView } from "@/components/shop/AccountView";
import { InView } from "@/components/ui/InView";

export const metadata: Metadata = {
  title: "Account",
  description: "Sign in or create an account.",
};

export default function AccountPage() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Home", href: "/" }, { label: "Account" }]} title="Account" />
      <div className="container-site pb-24 lg:pb-32">
        <InView delay={0.1}>
          <AccountView />
        </InView>
      </div>
    </>
  );
}
