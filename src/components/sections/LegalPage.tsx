import type { ReactNode } from "react";
import { PageHero } from "./blocks";
import { SITE } from "@/lib/site";

export function LegalPage({ title, crumb, intro, children }: { title: string; crumb: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ label: crumb }]} eyebrow="Legal" title={title} intro={<p>{intro}</p>} />
      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="border-l-2 border-signal pl-4 text-[13px] leading-relaxed text-muted lg:sticky lg:top-28">
              <p className="font-semibold text-ink">Status</p>
              <p>Draft for legal review before publication.</p>
              <p className="mt-3 font-semibold text-ink">Questions</p>
              <a href={`mailto:${SITE.email.sales}`} className="underline underline-offset-2">{SITE.email.sales}</a>
            </div>
          </aside>
          <article className="max-w-3xl space-y-6 text-[16px] leading-relaxed text-ink-2 lg:col-span-9 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-[26px] [&_h2]:font-semibold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
            {children}
          </article>
        </div>
      </section>
    </>
  );
}
