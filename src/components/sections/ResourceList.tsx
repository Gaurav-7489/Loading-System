import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RESOURCES, type Resource } from "@/lib/content";
import { getProduct } from "@/lib/products";

/** Readable, server-rendered resource table with product, format and access labels. */
export function ResourceList({ items = RESOURCES, caption = "Downloads and technical resources" }: { items?: Resource[]; caption?: string }) {
  return (
    <div className="overflow-x-auto rounded-[3px] border border-line" tabIndex={0} role="region" aria-label={`${caption} (scrollable table)`}>
      <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-paper-2 text-[13px] uppercase tracking-[0.08em] text-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Resource</th>
            <th scope="col" className="px-4 py-3 font-semibold">Type</th>
            <th scope="col" className="px-4 py-3 font-semibold">Product</th>
            <th scope="col" className="px-4 py-3 font-semibold">Format</th>
            <th scope="col" className="px-4 py-3 font-semibold">Access</th>
          </tr>
        </thead>
        <tbody>
          {items.map((r) => {
            const external = r.href.startsWith("http");
            return (
              <tr key={r.title} className="border-t border-line align-top">
                <th scope="row" className="px-4 py-3 font-semibold">
                  {external ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                      {r.title} <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href={r.href} className="link">
                      {r.title}
                    </Link>
                  )}
                  {r.note && <span className="block text-[13px] font-normal text-muted">{r.note}</span>}
                </th>
                <td className="px-4 py-3 text-ink-2">{r.type}</td>
                <td className="px-4 py-3 text-ink-2">{r.product ? getProduct(r.product)?.name : "All ranges"}</td>
                <td className="px-4 py-3 text-ink-2">{r.format}</td>
                <td className="px-4 py-3 text-ink-2">{r.access === "Form" ? "Short form, then email" : r.access === "External" ? "External library" : "Direct"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
