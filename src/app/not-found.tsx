import { ArrowLink } from "@/components/ui/ArrowLink";

export default function NotFound() {
  return (
    <div className="container-site flex flex-col items-center py-32 text-center lg:py-44">
      <p className="font-serif text-[44px] leading-tight lg:text-[64px]">This page isn&rsquo;t here</p>
      <p className="mt-4 max-w-md text-stone">
        It may have moved, or it hasn&rsquo;t been made yet. The shop has everything in one place.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ArrowLink href="/shop">Go to the shop</ArrowLink>
      </div>
    </div>
  );
}
