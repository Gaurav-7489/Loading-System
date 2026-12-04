import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { SITE, abs } from "@/lib/site";
import { Breadcrumbs } from "@/components/sections/blocks";
import { ContactTabs } from "@/components/sections/ContactTabs";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { buttonClass } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact — UAE office, quotation, service and technical advice",
  description: `Contact Loading Systems Middle East in Dubai South. Call ${SITE.phone.display}, request a quotation, a service visit or technical advice.`,
  alternates: { canonical: abs("/contact-us/") },
};

export default function ContactPage() {
  return (
    <>
      {/* UAE office first (brief §7) */}
      <section className="border-b border-line bg-paper-2">
        <div className="container-x py-8 lg:py-12">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="eyebrow">Contact · United Arab Emirates</p>
              <h1 className="mt-2.5 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.04]">Contact the Dubai South office</h1>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-2">
                Call us, email us or choose the right form below — quotation, service or technical advice — so your message reaches the right team
                first time.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={SITE.phone.href} className={buttonClass("signal", "lg")}>
                  <Phone className="size-4" aria-hidden /> Call {SITE.phone.display}
                </a>
                <a href={`mailto:${SITE.email.sales}`} className={buttonClass("outline", "lg")}>
                  <Mail className="size-4" aria-hidden /> Email us
                </a>
                {SITE.whatsapp && (
                  <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "lg")}>
                    <WhatsAppIcon className="size-4" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
            <div className="lg:col-span-6">
              <dl className="grid gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2">
                <div className="bg-white p-5">
                  <dt className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">
                    <Phone className="size-4 text-signal-ink" aria-hidden /> Phone
                  </dt>
                  <dd className="mt-1.5 text-[17px] font-semibold">
                    <a href={SITE.phone.href} className="hover:underline">
                      {SITE.phone.display}
                    </a>
                  </dd>
                </div>
                <div className="bg-white p-5">
                  <dt className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">
                    <Mail className="size-4 text-signal-ink" aria-hidden /> Email
                  </dt>
                  <dd className="mt-1.5 break-all text-[17px] font-semibold">
                    <a href={`mailto:${SITE.email.sales}`} className="hover:underline">
                      {SITE.email.sales}
                    </a>
                  </dd>
                </div>
                <div className="bg-white p-5">
                  <dt className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">
                    <MapPin className="size-4 text-signal-ink" aria-hidden /> Address
                  </dt>
                  <dd className="mt-1.5 text-[15.5px]">
                    <address className="not-italic">
                      {SITE.address.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                      <span className="block text-muted">{SITE.address.poBox}</span>
                    </address>
                    <a href={SITE.address.mapUrl} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-flex items-center gap-1 text-[14px]">
                      Directions <ArrowUpRight className="size-3.5" aria-hidden />
                      <span className="sr-only"> (opens Google Maps in a new tab)</span>
                    </a>
                  </dd>
                </div>
                <div className="bg-white p-5">
                  <dt className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">
                    <Clock className="size-4 text-signal-ink" aria-hidden /> Hours (GST)
                  </dt>
                  {SITE.hours.map((h) => (
                    <dd key={h.days} className="mt-1.5 flex justify-between gap-3 text-[15px]">
                      <span className="text-muted">{h.days}</span>
                      <span className="font-semibold tabular-nums">{h.time}</span>
                    </dd>
                  ))}
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="enquiry" className="py-12 lg:py-16" aria-label="Enquiry forms">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactTabs />
          </div>
          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-[3px] border border-line bg-paper-2 p-6">
              <h2 className="text-[17px] font-semibold">Breakdown at the bay?</h2>
              <p className="mt-1.5 text-[15px] text-ink-2">
                Call during office hours for the fastest response. Outside office hours, send a service request marked “Breakdown”.
              </p>
              <a href={SITE.phone.href} className="mt-3 inline-flex items-center gap-2 text-[16px] font-semibold hover:underline">
                <Phone className="size-4 text-signal-ink" aria-hidden /> {SITE.phone.display}
              </a>
            </div>
            <div className="rounded-[3px] border border-line p-6">
              <h2 className="text-[17px] font-semibold">Existing customer?</h2>
              <p className="mt-1.5 text-[15px] text-ink-2">View your installations and service history in the customer portal.</p>
              <a href={SITE.group.portalUrl} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex items-center gap-1.5 text-[15px]">
                <UserRound className="size-4" aria-hidden /> Customer portal<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Map and other offices — secondary */}
      <section className="border-t border-line bg-paper-2 py-12 lg:py-16" aria-labelledby="locations">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 id="locations" className="font-display text-[26px] font-semibold">
              Find us, or contact another Loading Systems office
            </h2>
            <p className="mt-3 text-[16px] text-ink-2">
              The Dubai South office serves the UAE. For projects in other countries, the group has offices across Europe and beyond.
            </p>
            <a href="https://www.loading-systems.com/en-ae/contact-us" target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex items-center gap-1 text-[15px]">
              All Loading Systems offices <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </div>
      </section>
    </>
  );
}
