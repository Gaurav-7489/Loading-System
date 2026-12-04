import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { Button } from "@/components/ui/Button";
import { SearchTrigger } from "@/components/sections/SearchTrigger";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container-x">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.04]">This page has moved or no longer exists</h1>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-2">Search the site, browse the product ranges below, or contact the Dubai South office.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <SearchTrigger />
          <Button href="/contact-us/" variant="outline">
            Contact us
          </Button>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <li key={p.slug} className="bg-white">
              <Link href={`/products/${p.slug}/`} className="block p-5 font-semibold hover:bg-paper-2 hover:text-signal-ink">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
