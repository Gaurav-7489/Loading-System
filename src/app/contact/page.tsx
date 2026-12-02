import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { PageHero } from "@/components/sections/blocks";
import { ContactTabs } from "@/components/sections/ContactTabs";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = {
  title: "Contact — request a quote or service in the UAE",
  description: `Contact Loading Systems Middle East in Dubai South. Call ${SITE.phone.display}, request a quote or send a service request.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const rows = [
    { icon: Phone, k: "Phone", v: SITE.phone.display, href: SITE.phone.href },
    ...(SITE.whatsapp ? [{ icon: WhatsAppIcon, k: "WhatsApp", v: SITE.whatsapp.display, href: SITE.whatsapp.href }] : []),
    { icon: Mail, k: "Sales", v: SITE.email.sales, href: `mailto:${SITE.email.sales}` },
    { icon: Mail, k: "Service", v: SITE.email.service, href: `mailto:${SITE.email.service}` },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="07 · Contact"
        title={"A quote, a service\nrequest or a call."}
        accent={["call."]}
        intro={<p>Your message goes to the team in Dubai South. Choose the form that fits, so it reaches the right people first time.</p>}
      />
      <section id="enquiry" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Suspense>
              <ContactTabs />
            </Suspense>
          </div>
          <aside className="lg:col-span-5">
            <div className="space-y-6 lg:sticky lg:top-28">
              <Reveal className="border border-ink">
                <p className="bg-ink px-6 py-4 font-display text-lg font-semibold text-white">Dubai office</p>
                <ul>
                  {rows.map((r) => (
                    <li key={r.k} className="border-b border-line last:border-0">
                      <a href={r.href} {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-paper-2">
                        <r.icon className="size-5 shrink-0 text-signal" aria-hidden />
                        <span className="flex-1">
                          <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{r.k}</span>
                          <span className="block text-[16px] font-semibold group-hover:text-signal-ink">{r.v}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="flex gap-4 border-t border-line px-6 py-4">
                    <MapPin className="mt-1 size-5 shrink-0 text-signal" aria-hidden />
                    <span>
                      <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Address</span>
                      <address className="not-italic text-[15.5px] font-semibold">
                        {SITE.address.lines.map((l) => (
                          <span key={l} className="block">{l}</span>
                        ))}
                      </address>
                    </span>
                  </li>
                  <li className="flex gap-4 border-t border-line px-6 py-4">
                    <Clock className="mt-1 size-5 shrink-0 text-signal" aria-hidden />
                    <dl className="flex-1 text-[14.5px]">
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Hours (GST)</dt>
                      {SITE.hours.map((h) => (
                        <dd key={h.days} className="mt-1 flex justify-between gap-4">
                          <span className="text-muted">{h.days}</span>
                          <span className="font-semibold tabular-nums">{h.time}</span>
                        </dd>
                      ))}
                    </dl>
                  </li>
                </ul>
              </Reveal>
              <Reveal delay={0.1}>
                <MapEmbed />
              </Reveal>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
