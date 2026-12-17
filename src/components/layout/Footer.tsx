import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { siteConfig } from "@/config/site";
import { InView } from "@/components/ui/InView";

/**
 * Dark coffee-brown footer: the logo above a brand statement and call to
 * action, three link columns, and a slim legal row.
 */
export function Footer() {
  const { contact, social } = siteConfig;

  return (
    <footer className="bg-espresso text-ivory">
      <div className="container-site pb-16 pt-20 lg:pb-24 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Logo, then statement */}
          <InView className="lg:col-span-5">
            <Link href="/" aria-label={`${siteConfig.name}, home`} className="inline-flex flex-col leading-none">
              <span className="font-serif text-[40px] font-medium tracking-[0.06em] text-ivory lg:text-[48px]">
                {siteConfig.name}
              </span>
              <span className="mt-2 text-[11px] uppercase tracking-[0.42em] text-ivory/60">
                {siteConfig.tagline}
              </span>
            </Link>
            <p className="mt-10 max-w-md font-serif text-[30px] leading-[1.2] text-ivory/90 lg:text-[36px]">
              Quiet pieces for every day, made to be <em className="italic">kept</em>.
            </p>
            <Link
              href="/collections"
              className="group mt-8 inline-flex items-center gap-3 border-b border-champagne/60 pb-1.5 text-[15px] text-champagne transition-colors duration-500 hover:border-champagne"
            >
              Explore the collection
              <ArrowRight
                size={16}
                strokeWidth={1.4}
                aria-hidden
                className="transition-transform duration-500 ease-quiet group-hover:translate-x-1"
              />
            </Link>
          </InView>

          {/* Link columns */}
          <InView delay={0.15} className="grid grid-cols-3 gap-6 sm:gap-10 lg:col-span-6 lg:col-start-7">
            <FooterColumn title="Shop">
              {siteConfig.categories.map((c) => (
                <FooterLink key={c.slug} href={`/shop/${c.slug}`}>
                  {c.label}
                </FooterLink>
              ))}
              <FooterLink href="/collections">Collections</FooterLink>
            </FooterColumn>

            <FooterColumn title="Help">
              {siteConfig.nav.help.map((l) => (
                <FooterLink key={l.href} href={l.href}>
                  {l.label}
                </FooterLink>
              ))}
            </FooterColumn>

            <FooterColumn title="Connect">
              <FooterLink href="/contact">Contact us</FooterLink>
              {contact.email ? <FooterLink href={`mailto:${contact.email}`}>{contact.email}</FooterLink> : null}
              {contact.phone ? <FooterLink href={`tel:${contact.phone}`}>{contact.phone}</FooterLink> : null}
              {social.map((s) => (
                <FooterLink key={s.href} href={s.href}>
                  {s.label}
                </FooterLink>
              ))}
            </FooterColumn>
          </InView>
        </div>
      </div>

      {/* Legal row */}
      <div className="border-t border-ivory/15">
        <div className="container-site flex flex-col items-start gap-3 py-6 text-[13px] text-ivory/60 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p>
            © {siteConfig.name}. All rights reserved.
          </p>
          <p>Prices in Indian rupees (₹)</p>
          <a
            href="#main"
            className="inline-flex items-center gap-2 text-ivory/80 transition-colors duration-500 hover:text-ivory"
          >
            Back to top
            <ArrowUp size={14} strokeWidth={1.4} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="label-caps text-ivory/55">{title}</h2>
      <ul className="mt-5 space-y-3 text-[15px] sm:mt-6 sm:space-y-3.5 sm:text-base">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-ivory/85 transition-colors duration-500 hover:text-champagne">
        {children}
      </Link>
    </li>
  );
}
