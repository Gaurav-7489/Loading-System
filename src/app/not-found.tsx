import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { Button } from "@/components/ui/Button";
import { SearchTrigger } from "@/components/sections/SearchTrigger";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pb-24 pt-[140px] lg:pt-[190px]">
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
      <div className="container-x relative">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 font-display text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
          This bay is <span className="text-signal">empty.</span>
        </h1>
        <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-ink-2">The page you were looking for has moved or no longer exists. Search, or try one of these.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <SearchTrigger />
          <Button href="/contact/" variant="outline">
            Contact us
          </Button>
        </div>
        <ul className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <li key={p.slug} className="bg-paper">
              <Link href={`/products/${p.slug}/`} className="block p-5 font-semibold transition-colors hover:bg-ink hover:text-white">
                <span className="mr-3 text-[12px] text-signal">{p.no}</span>
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
