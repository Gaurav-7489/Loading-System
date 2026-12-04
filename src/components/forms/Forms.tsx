"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, ExternalLink, Mail, Phone, RotateCcw } from "lucide-react";
import { EMIRATES, PARDOT, SITE } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { COUNTRIES, DEFAULT_COUNTRY, GCC } from "@/lib/countries";
import { FORM_ENDPOINT, SubmitError, readAttribution, sendEnquiry, type EnquiryKind, type EnquiryPayload } from "@/lib/crm";
import { SubmitButton } from "@/components/ui/Button";

/* ------------------------------------------------------------------ Types */

type Errors = Record<string, string>;
type Status =
  | { s: "idle" }
  | { s: "sending" }
  | { s: "sent"; reference?: string }
  | { s: "mailto" }
  | { s: "failed"; reason: SubmitError["reason"]; message?: string };

type Spec = {
  kind: EnquiryKind;
  route: EnquiryPayload["route"];
  required: string[];
  inbox: string;
  subject: (fd: FormData) => string;
};

const SPECS: Record<EnquiryKind, Spec> = {
  quote: {
    kind: "quote",
    route: "sales",
    required: ["firstName", "lastName", "email", "country", "location", "product", "message"],
    inbox: SITE.email.sales,
    subject: (fd) => `Quotation request — ${fd.get("product") || "Loading bay equipment"} — ${fd.get("company") || fd.get("lastName")}`,
  },
  service: {
    kind: "service",
    route: "service",
    required: ["urgency", "firstName", "lastName", "phone", "email", "country", "location", "site", "equipment", "message"],
    inbox: SITE.email.service,
    subject: (fd) => `Service request — ${fd.get("urgency")} — ${fd.get("site")}`,
  },
  advice: {
    kind: "advice",
    route: "technical",
    required: ["firstName", "lastName", "email", "company", "country", "location", "message"],
    inbox: SITE.email.sales,
    subject: (fd) => `Technical advice — ${fd.get("project") || "Project"} — ${fd.get("company")}`,
  },
};

const LABELS: Record<string, string> = {
  firstName: "First name",
  lastName: "Last name",
  email: "Email",
  phone: "Phone",
  company: "Company",
  country: "Country",
  location: "Emirate / city",
  product: "Product",
  message: "Message",
  urgency: "Urgency",
  site: "Site name and address",
  equipment: "Equipment",
};

/* ------------------------------------------------------------- Validation */

function validate(fd: FormData, spec: Spec): Errors {
  const e: Errors = {};
  const val = (k: string) => String(fd.get(k) ?? "").trim();
  for (const k of spec.required) if (!val(k)) e[k] = `Enter ${article(LABELS[k] ?? k)}.`;
  if (val("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val("email"))) e.email = "Enter an email address in the format name@company.com.";
  if (val("phone") && val("phone").replace(/\D/g, "").length < 7) e.phone = "Enter a phone number with the country code, for example +971 50 123 4567.";
  if (val("bays") && !/^\d{1,4}$/.test(val("bays"))) e.bays = "Enter the number of loading bays as a whole number.";
  if (e.urgency) e.urgency = "Choose how urgent the request is.";
  if (e.location) e.location = val("country") === DEFAULT_COUNTRY ? "Choose the emirate where the site is." : "Enter the city or region of the site.";
  return e;
}

const article = (label: string) => {
  const l = label.toLowerCase();
  return /^(email|emirate)/.test(l) ? `an ${l}` : l === "message" ? "a message" : `your ${l}`;
};

function buildPayload(fd: FormData, spec: Spec): EnquiryPayload {
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  const country = s("country");
  const details: Record<string, string> = {};
  for (const k of ["projectType", "bays", "timeline", "urgency", "site", "equipment", "identifier", "project", "stage", "role"]) if (s(k)) details[k] = s(k);
  return {
    kind: spec.kind,
    route: spec.route,
    firstName: s("firstName"),
    lastName: s("lastName"),
    email: s("email"),
    phone: s("phone"),
    company: s("company"),
    country,
    countryPardotValue: COUNTRIES.find((c) => c.name === country)?.pardot,
    projectLocation: s("location"),
    product: s("product") || s("equipment") || undefined,
    message: s("message"),
    details,
    marketingOptIn: fd.get("marketing") === "yes",
    attribution: readAttribution(),
    page: typeof location !== "undefined" ? location.pathname + location.search : "",
    submittedAt: new Date().toISOString(),
  };
}

function mailtoFor(p: EnquiryPayload, spec: Spec, fd: FormData) {
  const lines = [
    `Name: ${p.firstName} ${p.lastName}`,
    p.company ? `Company: ${p.company}` : null,
    `Email: ${p.email}`,
    p.phone ? `Phone: ${p.phone}` : null,
    `Country: ${p.country}`,
    `Location: ${p.projectLocation}`,
    p.product ? `Product: ${p.product}` : null,
    ...Object.entries(p.details).map(([k, v]) => `${k}: ${v}`),
    "",
    p.message,
    "",
    `Marketing e-mails: ${p.marketingOptIn ? "yes" : "no"}`,
  ].filter((x): x is string => typeof x === "string");
  return `mailto:${spec.inbox}?subject=${encodeURIComponent(spec.subject(fd))}&body=${encodeURIComponent(lines.join("\n"))}`;
}

/* --------------------------------------------------------------- Hook */

function useEnquiry(kind: EnquiryKind) {
  const spec = SPECS[kind];
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ s: "idle" });
  const inFlight = useRef(false);
  const summary = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const submit = async () => {
    const form = formRef.current;
    if (!form || inFlight.current) return; // prevents duplicate submission
    const fd = new FormData(form);
    if (fd.get("company_website")) return; // honeypot
    const e = validate(fd, spec);
    setErrors(e);
    if (Object.keys(e).length) {
      setStatus({ s: "idle" });
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    const payload = buildPayload(fd, spec);
    if (!FORM_ENDPOINT) {
      // No online endpoint configured: hand over to the visitor's email app, honestly labelled.
      window.location.href = mailtoFor(payload, spec, fd);
      setStatus({ s: "mailto" });
      return;
    }
    inFlight.current = true;
    setStatus({ s: "sending" });
    try {
      const r = await sendEnquiry(payload);
      setStatus({ s: "sent", reference: r.reference });
      window.dispatchEvent(new CustomEvent("lsme:enquiry", { detail: { kind, route: spec.route } }));
    } catch (err) {
      const se = err instanceof SubmitError ? err : new SubmitError("server");
      setStatus({ s: "failed", reason: se.reason, message: se.message !== se.reason ? se.message : undefined });
      requestAnimationFrame(() => summary.current?.focus());
    } finally {
      inFlight.current = false;
    }
  };

  return { spec, errors, status, setStatus, submit, summary, formRef };
}

/* ------------------------------------------------------------- Fields */

function Field({
  id,
  name,
  label,
  error,
  hint,
  required,
  className,
  children,
}: {
  id: string;
  name: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: (p: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string; "aria-required"?: boolean }) => ReactNode;
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label} {required ? <span className="font-normal text-signal-ink">(required)</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-0.5 mb-1.5 text-[13.5px] text-muted">
          {hint}
        </p>
      )}
      {children({ id, name, "aria-invalid": !!error, "aria-describedby": describedBy, "aria-required": required || undefined })}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 flex items-start gap-1.5 text-[14px] font-medium text-signal-ink">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
    </div>
  );
}

function Select({ children, ...p }: { children: ReactNode } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...p} className="field appearance-none pr-10">
        {children}
      </select>
      <svg className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2" viewBox="0 0 16 16" aria-hidden>
        <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </div>
  );
}

/** Country (UAE preselected) + a location field that suits the chosen country. */
function CountryLocation({ fid, errors, siteLabel = "project" }: { fid: string; errors: Errors; siteLabel?: string }) {
  const [country, setCountry] = useState<string>(DEFAULT_COUNTRY);
  const uae = country === DEFAULT_COUNTRY;
  const gccOthers = GCC.filter((c) => c !== DEFAULT_COUNTRY);
  return (
    <>
      <Field id={`${fid}-country`} name="country" label="Country" required error={errors.country}>
        {(p) => (
          <Select {...p} value={country} onChange={(e) => setCountry(e.target.value)} autoComplete="country-name">
            <option value={DEFAULT_COUNTRY}>{DEFAULT_COUNTRY}</option>
            <optgroup label="Gulf region">
              {gccOthers.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </optgroup>
            <optgroup label="All countries">
              {COUNTRIES.filter((c) => !(GCC as readonly string[]).includes(c.name))
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((c) => (
                  <option key={c.pardot} value={c.name}>
                    {c.name}
                  </option>
                ))}
            </optgroup>
          </Select>
        )}
      </Field>
      {uae ? (
        <Field key="emirate" id={`${fid}-location`} name="location" label={`Emirate of the ${siteLabel}`} required error={errors.location}>
          {(p) => (
            <Select {...p} defaultValue="">
              <option value="" disabled>
                Select an emirate
              </option>
              {EMIRATES.map((e) => (
                <option key={e}>{e}</option>
              ))}
            </Select>
          )}
        </Field>
      ) : (
        <Field key="city" id={`${fid}-location`} name="location" label={`City or region of the ${siteLabel}`} required error={errors.location}>
          {(p) => <input {...p} className="field" autoComplete="address-level2" />}
        </Field>
      )}
    </>
  );
}

function NameFields({ fid, errors }: { fid: string; errors: Errors }) {
  return (
    <>
      <Field id={`${fid}-firstName`} name="firstName" label="First name" required error={errors.firstName}>
        {(p) => <input {...p} autoComplete="given-name" className="field" />}
      </Field>
      <Field id={`${fid}-lastName`} name="lastName" label="Last name" required error={errors.lastName}>
        {(p) => <input {...p} autoComplete="family-name" className="field" />}
      </Field>
    </>
  );
}

function ContactFields({ fid, errors, phoneRequired, companyRequired, phoneHint }: { fid: string; errors: Errors; phoneRequired?: boolean; companyRequired?: boolean; phoneHint?: string }) {
  return (
    <>
      <Field id={`${fid}-email`} name="email" label="Email" required error={errors.email}>
        {(p) => <input {...p} type="email" autoComplete="email" inputMode="email" spellCheck={false} className="field" />}
      </Field>
      <Field id={`${fid}-phone`} name="phone" label="Phone" required={phoneRequired} error={errors.phone} hint={phoneHint ?? "Include the country code, e.g. +971."}>
        {(p) => <input {...p} type="tel" autoComplete="tel" inputMode="tel" className="field" />}
      </Field>
      <Field id={`${fid}-company`} name="company" label="Company" required={companyRequired} error={errors.company} className="sm:col-span-2">
        {(p) => <input {...p} autoComplete="organization" className="field" />}
      </Field>
    </>
  );
}

/** Optional, unticked marketing subscription — separate from processing the enquiry. */
function MarketingAndPrivacy({ fid }: { fid: string }) {
  return (
    <div className="space-y-4 sm:col-span-2">
      <div className="flex items-start gap-3 rounded-[3px] border border-line bg-paper-2 p-4">
        <input id={`${fid}-marketing`} type="checkbox" name="marketing" value="yes" className="mt-1 size-5 shrink-0 accent-[#1d1d1b]" />
        <label htmlFor={`${fid}-marketing`} className="text-[14.5px] leading-relaxed text-ink-2">
          <span className="font-semibold text-ink">Keep me informed (optional).</span> Send me occasional news about Loading Systems products and
          services. You can unsubscribe at any time. Your enquiry is handled whether or not you tick this box.
        </label>
      </div>
      <p className="text-[13.5px] leading-relaxed text-muted">
        We use your details to respond to this enquiry, as described in our{" "}
        <Link href="/privacy/" className="link">
          privacy notice
        </Link>
        .
      </p>
    </div>
  );
}

function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Company website
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/* --------------------------------------------------- Status messages */

function StatusPanel({
  errors,
  status,
  refEl,
  fid,
  onRetry,
  kind,
}: {
  errors: Errors;
  status: Status;
  refEl: React.RefObject<HTMLDivElement | null>;
  fid: string;
  onRetry: () => void;
  kind: EnquiryKind;
}) {
  const keys = Object.keys(errors);
  return (
    <div ref={refEl} tabIndex={-1} className="outline-none">
      {keys.length > 0 && (
        <div role="alert" className="mb-6 rounded-[3px] border-l-4 border-signal bg-signal-soft p-4 text-[15px]">
          <p className="font-semibold">
            {keys.length === 1 ? "There is 1 problem" : `There are ${keys.length} problems`} with your form:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {keys.map((k) => (
              <li key={k}>
                <a href={`#${fid}-${k}`} className="link">
                  {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {status.s === "failed" && (
        <div role="alert" className="mb-6 rounded-[3px] border-l-4 border-signal bg-signal-soft p-4 text-[15px]">
          <p className="font-semibold">
            {status.reason === "network"
              ? "Your enquiry was not sent — the connection failed."
              : status.reason === "rejected"
                ? "Your enquiry was not accepted."
                : "Your enquiry was not sent — our system did not respond correctly."}
          </p>
          <p className="mt-1 text-ink-2">
            {status.message ? `${status.message} ` : ""}Your answers are still filled in below. Try again, or contact us directly.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <button type="button" onClick={onRetry} className="inline-flex items-center gap-1.5 font-semibold text-signal-ink underline underline-offset-2">
              <RotateCcw className="size-4" aria-hidden /> Try again
            </button>
            <a href={SITE.phone.href} className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2">
              <Phone className="size-4" aria-hidden /> {SITE.phone.display}
            </a>
            {kind === "quote" && (
              <a href={PARDOT.quote} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2">
                <ExternalLink className="size-4" aria-hidden /> Use our existing quotation form
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Done({ kind, status, onReset }: { kind: EnquiryKind; status: Status; onReset: () => void }) {
  const what = kind === "quote" ? "quotation request" : kind === "service" ? "service request" : "request for advice";
  if (status.s === "mailto") {
    return (
      <div role="status" className="rounded-[3px] border border-ink bg-white p-6 sm:p-8">
        <Mail className="size-10 text-ink" aria-hidden />
        <h3 className="mt-4 font-display text-[26px] font-semibold leading-tight">Almost done — send the email to finish</h3>
        <p className="mt-2 text-[15.5px] text-ink-2">
          Your email app should have opened with your {what} filled in, addressed to <strong>{SPECS[kind].inbox}</strong>. Your request is only
          sent when you press send there.
        </p>
        <ul className="mt-5 space-y-2 text-[15px]">
          <li>
            Email app didn’t open?{" "}
            <a href={`mailto:${SPECS[kind].inbox}`} className="link">
              Email {SPECS[kind].inbox}
            </a>
          </li>
          {kind === "quote" && (
            <li>
              Prefer an online form?{" "}
              <a href={PARDOT.quote} target="_blank" rel="noopener noreferrer" className="link">
                Use our existing quotation form<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          )}
          <li>
            Or call{" "}
            <a href={SITE.phone.href} className="link">
              {SITE.phone.display}
            </a>
          </li>
        </ul>
        <button type="button" onClick={onReset} className="mt-6 text-[14.5px] font-semibold underline underline-offset-4">
          Back to the form
        </button>
      </div>
    );
  }
  const steps =
    kind === "service"
      ? ["The service team reviews your request during office hours.", "We call you to confirm the fault and the equipment.", "A technician visit or spare part is arranged."]
      : kind === "advice"
        ? ["A specialist reviews your project information.", "We contact you to discuss drawings, BIM objects or specifications.", "You receive advice tailored to the project."]
        : ["The Dubai team reviews your enquiry during office hours.", "An advisor contacts you to confirm the project details.", "You receive a recommendation and quotation."];
  return (
    <div role="status" className="rounded-[3px] border border-go/40 bg-go-soft p-6 sm:p-8">
      <CheckCircle2 className="size-10 text-go" aria-hidden />
      <h3 className="mt-4 font-display text-[26px] font-semibold leading-tight">Thank you — we have received your {what}.</h3>
      {status.s === "sent" && status.reference && (
        <p className="mt-2 text-[15.5px]">
          Reference: <strong>{status.reference}</strong>
        </p>
      )}
      <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">What happens next</p>
      <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15.5px]">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p className="mt-5 text-[15px] text-ink-2">
        Urgent? Call{" "}
        <a href={SITE.phone.href} className="link">
          {SITE.phone.display}
        </a>{" "}
        ({SITE.hoursShort}).
      </p>
      <button type="button" onClick={onReset} className="mt-5 text-[14.5px] font-semibold underline underline-offset-4">
        Send another request
      </button>
    </div>
  );
}

/* ------------------------------------------------------------- Forms */

function FormShell({
  kind,
  label,
  children,
  submitLabel,
  note,
}: {
  kind: EnquiryKind;
  label: string;
  children: (ctx: { fid: string; errors: Errors }) => ReactNode;
  submitLabel: string;
  note: string;
}) {
  const f = useEnquiry(kind);
  const fid = `f-${kind}`;
  if (f.status.s === "sent" || f.status.s === "mailto") return <Done kind={kind} status={f.status} onReset={() => f.setStatus({ s: "idle" })} />;
  return (
    <form
      ref={f.formRef}
      noValidate
      aria-label={label}
      aria-busy={f.status.s === "sending"}
      onSubmit={(e) => {
        e.preventDefault();
        f.submit();
      }}
      className="relative"
    >
      <StatusPanel errors={f.errors} status={f.status} refEl={f.summary} fid={fid} onRetry={f.submit} kind={kind} />
      <Honeypot />
      <fieldset disabled={f.status.s === "sending"} className="grid gap-5 sm:grid-cols-2">
        {children({ fid, errors: f.errors })}
      </fieldset>
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <SubmitButton loading={f.status.s === "sending"} variant={kind === "quote" ? "signal" : "ink"}>
          {submitLabel}
        </SubmitButton>
        <p className="text-[14px] text-muted">{note}</p>
      </div>
      <p className="sr-only" aria-live="polite">
        {f.status.s === "sending" ? "Sending your request…" : ""}
      </p>
    </form>
  );
}

const PRODUCT_OPTIONS = [...PRODUCTS.map((p) => p.name), "Not sure yet — please advise"];

export function QuoteForm({ product }: { product?: string }) {
  const preselected = PRODUCTS.find((p) => p.slug === product)?.name;
  return (
    <FormShell kind="quote" label="Equipment quotation" submitLabel="Send quotation request" note="Goes to the Dubai sales team.">
      {({ fid, errors }) => (
        <>
          <NameFields fid={fid} errors={errors} />
          <ContactFields fid={fid} errors={errors} />
          <CountryLocation fid={fid} errors={errors} />
          <Field id={`${fid}-product`} name="product" label="Product" required error={errors.product} hint={preselected ? "Pre-selected from the page you came from — change it if needed." : undefined}>
            {(p) => (
              <Select {...p} defaultValue={preselected ?? ""}>
                <option value="" disabled>
                  Select a product
                </option>
                {PRODUCT_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Select>
            )}
          </Field>
          <Field id={`${fid}-projectType`} name="projectType" label="Project type" error={errors.projectType}>
            {(p) => (
              <Select {...p} defaultValue="">
                <option value="">Select a project type</option>
                {["New building", "Extension of an existing building", "Replacing existing equipment", "Upgrade or modernisation"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Select>
            )}
          </Field>
          <Field id={`${fid}-bays`} name="bays" label="Number of loading bays" error={errors.bays}>
            {(p) => <input {...p} inputMode="numeric" className="field" />}
          </Field>
          <Field id={`${fid}-timeline`} name="timeline" label="Timeline" error={errors.timeline}>
            {(p) => (
              <Select {...p} defaultValue="">
                <option value="">When do you need it?</option>
                {["As soon as possible", "Within 3 months", "3–6 months", "6–12 months", "Researching options"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Select>
            )}
          </Field>
          <Field id={`${fid}-message`} name="message" label="Project details" required error={errors.message} hint="Building type, vehicles you load, temperature control, existing equipment…" className="sm:col-span-2">
            {(p) => <textarea {...p} rows={5} className="field resize-y" />}
          </Field>
          <MarketingAndPrivacy fid={fid} />
        </>
      )}
    </FormShell>
  );
}

const URGENCY = [
  { value: "Breakdown — bay out of use", label: "Breakdown", desc: "The bay cannot be used." },
  { value: "Fault — bay still working", label: "Fault", desc: "Working, but needs attention." },
  { value: "Planned maintenance or inspection", label: "Maintenance", desc: "Schedule maintenance or an inspection." },
  { value: "Modernisation or upgrade", label: "Upgrade", desc: "Improve or extend existing equipment." },
];

export function ServiceForm({ product }: { product?: string }) {
  const preselected = PRODUCTS.find((p) => p.slug === product)?.name;
  return (
    <FormShell kind="service" label="Service or repair request" submitLabel="Send service request" note="Goes to the service team.">
      {({ fid, errors }) => (
        <>
          <fieldset className="sm:col-span-2" aria-describedby={errors.urgency ? `${fid}-urgency-err` : undefined}>
            <legend className="label">
              How urgent is it? <span className="font-normal text-signal-ink">(required)</span>
            </legend>
            <div id={`${fid}-urgency`} tabIndex={-1} className="grid gap-2 sm:grid-cols-2">
              {URGENCY.map((o) => (
                <label key={o.value} className="flex cursor-pointer items-start gap-3 rounded-[3px] border border-line-strong p-4 has-[:checked]:border-ink has-[:checked]:bg-paper-2 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-signal">
                  <input type="radio" name="urgency" value={o.value} className="mt-1 size-4 shrink-0 accent-[#1d1d1b]" aria-invalid={!!errors.urgency} />
                  <span>
                    <span className="block text-[15px] font-semibold">{o.label}</span>
                    <span className="block text-[13.5px] text-muted">{o.desc}</span>
                  </span>
                </label>
              ))}
            </div>
            {errors.urgency && (
              <p id={`${fid}-urgency-err`} className="mt-1.5 flex items-center gap-1.5 text-[14px] font-medium text-signal-ink">
                <AlertCircle className="size-4" aria-hidden /> {errors.urgency}
              </p>
            )}
          </fieldset>
          <NameFields fid={fid} errors={errors} />
          <ContactFields fid={fid} errors={errors} phoneRequired phoneHint="The number the technician should call. Include the country code." />
          <CountryLocation fid={fid} errors={errors} siteLabel="site" />
          <Field id={`${fid}-site`} name="site" label="Site name and address" required error={errors.site}>
            {(p) => <input {...p} className="field" autoComplete="street-address" />}
          </Field>
          <Field id={`${fid}-equipment`} name="equipment" label="Equipment" required error={errors.equipment}>
            {(p) => (
              <Select {...p} defaultValue={preselected ?? ""}>
                <option value="" disabled>
                  Select equipment
                </option>
                {[...PRODUCTS.map((x) => x.name), "Not sure"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Select>
            )}
          </Field>
          <Field id={`${fid}-identifier`} name="identifier" label="Serial number or bay number" error={errors.identifier} hint="Found on the type plate. Helps us bring the right parts." className="sm:col-span-2">
            {(p) => <input {...p} className="field" />}
          </Field>
          <Field id={`${fid}-message`} name="message" label="What is happening?" required error={errors.message} hint="Describe the fault, any error codes and when it started. We may ask for photos when we call." className="sm:col-span-2">
            {(p) => <textarea {...p} rows={4} className="field resize-y" />}
          </Field>
          <MarketingAndPrivacy fid={fid} />
        </>
      )}
    </FormShell>
  );
}

export function AdviceForm({ product }: { product?: string }) {
  const preselected = PRODUCTS.find((p) => p.slug === product)?.name;
  return (
    <FormShell kind="advice" label="Architect or technical advice" submitLabel="Ask for advice" note="Goes to our technical specialists.">
      {({ fid, errors }) => (
        <>
          <NameFields fid={fid} errors={errors} />
          <ContactFields fid={fid} errors={errors} companyRequired />
          <Field id={`${fid}-role`} name="role" label="Your role" error={errors.role}>
            {(p) => (
              <Select {...p} defaultValue="">
                <option value="">Select your role</option>
                {["Architect", "Consultant / engineer", "Contractor", "Developer", "End user", "Other"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Select>
            )}
          </Field>
          <Field id={`${fid}-stage`} name="stage" label="Project stage" error={errors.stage}>
            {(p) => (
              <Select {...p} defaultValue="">
                <option value="">Select a stage</option>
                {["Concept", "Design development", "Tender", "Construction", "Existing building"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Select>
            )}
          </Field>
          <CountryLocation fid={fid} errors={errors} />
          <Field id={`${fid}-project`} name="project" label="Project name" error={errors.project}>
            {(p) => <input {...p} className="field" />}
          </Field>
          <Field id={`${fid}-product`} name="product" label="Products of interest" error={errors.product}>
            {(p) => (
              <Select {...p} defaultValue={preselected ?? ""}>
                <option value="">Select a product</option>
                {PRODUCT_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Select>
            )}
          </Field>
          <Field id={`${fid}-message`} name="message" label="What do you need?" required error={errors.message} hint="E.g. BIM objects, CAD drawings, specifications, loading bay layout advice." className="sm:col-span-2">
            {(p) => <textarea {...p} rows={5} className="field resize-y" />}
          </Field>
          <MarketingAndPrivacy fid={fid} />
        </>
      )}
    </FormShell>
  );
}

export const FORM_IS_ONLINE = Boolean(FORM_ENDPOINT);
