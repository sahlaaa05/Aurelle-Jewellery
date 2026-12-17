import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHeader } from "@/components/shop/PageHeader";
import { ContactForm } from "@/components/shop/ContactForm";
import { InView } from "@/components/ui/InView";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name}.`,
};

/* General answers only: no delivery times, prices or policies are promised. */
const questions = [
  {
    q: "How do I find my ring size?",
    a: "Measure the inside of a ring that fits you well and compare it with the sizes on the product page, or send us a message and we'll help.",
  },
  {
    q: "How should I look after my jewellery?",
    a: "Store each piece on its own, put it on after perfume and lotion, and take it off before swimming or exercise. Wipe it gently with a soft, dry cloth.",
  },
  {
    q: "Where are delivery and returns details?",
    a: "Delivery options, timings and costs are shown at checkout. Our full returns policy will be published here.",
  },
];

export default function ContactPage() {
  const { email, phone, address } = siteConfig.contact;
  const hasDetails = Boolean(email || phone || address);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title="Get in touch"
        intro="Questions about a piece, sizing or an order? Send us a message."
      />
      <div className="container-site grid gap-16 pb-24 lg:grid-cols-12 lg:gap-8 lg:pb-32">
        <div className="lg:col-span-7">
          <InView delay={0.1}>
            <ContactForm />
          </InView>
        </div>

        <InView as="div" delay={0.2} className="lg:col-span-4 lg:col-start-9">
        <aside className="space-y-12">
          <div>
            <h2 className="font-serif text-[28px] leading-none">Contact details</h2>
            {hasDetails ? (
              <dl className="mt-6 space-y-4 text-[15px]">
                {email ? (
                  <div>
                    <dt className="text-stone">Email</dt>
                    <dd>
                      <a href={`mailto:${email}`} className="underline underline-offset-4 hover:text-bronze">
                        {email}
                      </a>
                    </dd>
                  </div>
                ) : null}
                {phone ? (
                  <div>
                    <dt className="text-stone">Phone</dt>
                    <dd>
                      <a href={`tel:${phone}`} className="underline underline-offset-4 hover:text-bronze">
                        {phone}
                      </a>
                    </dd>
                  </div>
                ) : null}
                {address ? (
                  <div>
                    <dt className="text-stone">Address</dt>
                    <dd>{address}</dd>
                  </div>
                ) : null}
              </dl>
            ) : (
              <p className="mt-6 text-[15px] leading-relaxed text-stone">
                Our email and phone details will appear here soon. Until then, the form is the best way to reach us.
              </p>
            )}
          </div>

          <div>
            <h2 className="font-serif text-[28px] leading-none">Common questions</h2>
            <div className="mt-4 border-t border-line">
              {questions.map((item) => (
                <details key={item.q} className="group border-b border-line">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[15px] [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <Plus size={16} strokeWidth={1.4} aria-hidden className="shrink-0 transition-transform duration-500 group-open:rotate-45" />
                  </summary>
                  <p className="pb-5 text-[15px] leading-relaxed text-stone">{item.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-sm text-stone">
              Looking for a piece?{" "}
              <Link href="/shop" className="text-ink underline underline-offset-4 hover:text-bronze">
                Browse the shop
              </Link>
            </p>
          </div>
        </aside>
        </InView>
      </div>
    </>
  );
}
