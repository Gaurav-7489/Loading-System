"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useId, useRef, useState, type ReactNode } from "react";
import { AlertCircle, ImagePlus, X } from "lucide-react";
import { EMIRATES, SITE } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { EASE, cn } from "@/lib/utils";
import { SubmitButton } from "@/components/ui/Button";

/**
 * Submission: if NEXT_PUBLIC_FORM_ENDPOINT is set, forms POST multipart data
 * there (the endpoint must validate server-side, rate-limit and route sales vs
 * service — K2/E3/E4). Without an endpoint, the visitor's email app opens with
 * the enquiry pre-filled and addressed to the right inbox, so nothing is lost.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Errors = Record<string, string>;
type Kind = "sales" | "service";

function validate(fd: FormData, required: string[]): Errors {
  const e: Errors = {};
  for (const k of required) if (!String(fd.get(k) ?? "").trim()) e[k] = "This field is required.";
  const email = String(fd.get("email") ?? "");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address, like name@company.ae.";
  const phone = String(fd.get("phone") ?? "");
  if (phone && phone.replace(/[^\d]/g, "").length < 8) e.phone = "Enter a phone number with at least 8 digits, like +971 50 123 4567.";
  if (!fd.get("consent")) e.consent = "Please confirm you have read the privacy notice.";
  return e;
}

async function submit(kind: Kind, fd: FormData) {
  fd.set("form", kind);
  if (fd.get("company_website")) return; // honeypot
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, { method: "POST", body: fd, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("send-failed");
    return;
  }
  const to = kind === "service" ? SITE.email.service : SITE.email.sales;
  const subject = kind === "service" ? `Service request — ${fd.get("urgency") ?? ""} — ${fd.get("site") ?? ""}` : `Quote enquiry — ${fd.get("product") ?? ""} — ${fd.get("company") ?? ""}`;
  const body = [...fd.entries()]
    .filter(([k, v]) => typeof v === "string" && v && !["consent", "form", "company_website"].includes(k))
    .map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`)
    .join("\n");
  const photos = fd.getAll("photos").filter((f) => f instanceof File && f.size > 0);
  const note = photos.length ? `\n\n(Please attach the ${photos.length} photo(s) you selected to this email.)` : "";
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body + note)}`;
  await new Promise((r) => setTimeout(r, 600));
}

/* ------------------------------------------------------------- Fields */

function Field({
  name,
  label,
  error,
  hint,
  required,
  className,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; name: string; required?: boolean }) => ReactNode;
}) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label} {required ? <span className="text-signal-ink" aria-hidden>*</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children({ id, name, required, "aria-invalid": !!error, "aria-describedby": describedBy })}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[12.5px] text-muted">
          {hint}
        </p>
      )}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-err`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 overflow-hidden pt-1.5 text-[13px] font-medium text-signal-ink"
          >
            <AlertCircle className="size-3.5 shrink-0" aria-hidden /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Select({ options, placeholder, defaultValue, ...p }: { options: readonly string[] | { value: string; label: string }[]; placeholder: string; defaultValue?: string } & Record<string, unknown>) {
  return (
    <div className="relative">
      <select {...p} defaultValue={defaultValue ?? ""} className="field appearance-none pr-10">
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) =>
          typeof o === "string" ? (
            <option key={o}>{o}</option>
          ) : (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ),
        )}
      </select>
      <svg className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2" viewBox="0 0 16 16" aria-hidden>
        <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function ChoiceCards({
  name,
  legend,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  legend: string;
  options: { value: string; label: string; desc?: string; tone?: "urgent" }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  const id = useId();
  return (
    <fieldset aria-describedby={error ? `${id}-err` : undefined}>
      <legend className="label">
        {legend} <span className="text-signal-ink" aria-hidden>*</span>
      </legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => {
          const on = value === o.value;
          return (
            <label
              key={o.value}
              className={cn(
                "relative flex cursor-pointer items-start gap-3 border p-4 transition-colors",
                on ? "border-ink" : "border-line hover:border-ink/40",
              )}
            >
              <input type="radio" name={name} value={o.value} checked={on} onChange={() => onChange(o.value)} className="peer sr-only" />
              {on && <motion.span layoutId={`${name}-sel`} className="absolute inset-0 bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span
                className={cn(
                  "relative mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal",
                  on ? "border-white" : "border-ink/40",
                )}
              >
                {on && <span className="size-1.5 rounded-full bg-white" />}
              </span>
              <span className="relative">
                <span className={cn("flex items-center gap-2 text-[14.5px] font-semibold", on && "text-white")}>
                  {o.tone === "urgent" && <span className="size-2 rounded-full bg-signal" aria-hidden />}
                  {o.label}
                </span>
                {o.desc && <span className={cn("mt-0.5 block text-[12.5px]", on ? "text-white/70" : "text-muted")}>{o.desc}</span>}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-signal-ink">
          <AlertCircle className="size-3.5" aria-hidden /> {error}
        </p>
      )}
    </fieldset>
  );
}

function Consent({ error }: { error?: string }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed text-ink-2">
        <input type="checkbox" name="consent" aria-invalid={!!error} className="mt-0.5 size-4 shrink-0 accent-signal" />
        <span>
          I have read the{" "}
          <Link href="/privacy/" className="font-semibold underline underline-offset-2">
            privacy notice
          </Link>{" "}
          and agree that Loading Systems Middle East may use these details to respond to my request.
        </span>
      </label>
      {error && <p className="mt-1.5 pl-7 text-[13px] font-medium text-signal-ink">{error}</p>}
    </div>
  );
}

/** Off-screen honeypot: real people never fill it in (E6; add Turnstile on the endpoint). */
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

/* ---------------------------------------------------------- Success */

function Success({ kind, onReset }: { kind: Kind; onReset: () => void }) {
  const steps =
    kind === "sales"
      ? ["The Dubai team reviews your enquiry during office hours.", "An advisor contacts you to confirm the details of your project.", "You receive a recommendation and quotation."]
      : ["The service team reviews your request during office hours.", "We call you to confirm the fault and the equipment.", "An engineer visit or spare part is arranged."];
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="border border-ink bg-card p-8 sm:p-10"
    >
      <svg viewBox="0 0 52 52" className="size-14" aria-hidden>
        <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#c8361a" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: EASE }} />
        <motion.path d="M15 27l7 7 15-15" fill="none" stroke="#111" strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5, ease: EASE }} />
      </svg>
      <h3 className="mt-6 font-display text-3xl font-semibold tracking-[-0.03em]">
        {kind === "sales" ? "Thank you — your enquiry is on its way." : "Thank you — your service request is on its way."}
      </h3>
      {!ENDPOINT && (
        <p className="mt-3 text-[14.5px] text-muted">
          Your email app has opened with the details filled in. Press send to deliver it to{" "}
          <strong className="text-ink">{kind === "service" ? SITE.email.service : SITE.email.sales}</strong>.
        </p>
      )}
      <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">What happens next</p>
      <ol className="mt-3 space-y-3">
        {steps.map((s, i) => (
          <motion.li
            key={s}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.12, duration: 0.5, ease: EASE }}
            className="flex gap-4 text-[15px]"
          >
            <span className="font-display font-semibold text-signal-ink">0{i + 1}</span> {s}
          </motion.li>
        ))}
      </ol>
      <p className="mt-6 text-[14px] text-ink-2">
        Urgent? Call <a href={SITE.phone.href} className="font-semibold underline underline-offset-2">{SITE.phone.display}</a> — Mon–Fri 09:00–17:00, Sat 09:00–13:00.
      </p>
      <button type="button" onClick={onReset} className="mt-6 text-[14px] font-semibold underline underline-offset-4 hover:text-signal-ink">
        Send another {kind === "sales" ? "enquiry" : "request"}
      </button>
    </motion.div>
  );
}

function useFormState(kind: Kind, required: string[], extra?: (fd: FormData, e: Errors) => void) {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const summary = useRef<HTMLDivElement>(null);
  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const e = validate(fd, required);
    extra?.(fd, e);
    setErrors(e);
    if (Object.keys(e).length) {
      setTimeout(() => summary.current?.focus(), 50);
      return;
    }
    setState("sending");
    try {
      await submit(kind, fd);
      setState("sent");
    } catch {
      setState("failed");
    }
  };
  return { errors, state, setState, onSubmit, summary };
}

function ErrorSummary({ errors, refEl, failed }: { errors: Errors; refEl: React.RefObject<HTMLDivElement | null>; failed: boolean }) {
  const n = Object.keys(errors).length;
  return (
    <div ref={refEl} tabIndex={-1} aria-live="assertive" className="outline-none">
      <AnimatePresence>
        {(n > 0 || failed) && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-6 flex items-start gap-3 border-l-4 border-signal bg-signal-soft p-4 text-[14px]"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-signal-ink" aria-hidden />
            {failed ? (
              <span>
                Sorry, the form could not be sent. Please call <a className="font-semibold underline" href={SITE.phone.href}>{SITE.phone.display}</a> or email{" "}
                <a className="font-semibold underline" href={`mailto:${SITE.email.sales}`}>{SITE.email.sales}</a>.
              </span>
            ) : (
              <span>
                <strong>{n === 1 ? "1 field needs" : `${n} fields need`} your attention.</strong> Please check the highlighted fields below.
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------- Sales form */

const REQUEST_TYPES = ["New building or project", "Replacing existing equipment", "Upgrade or modernisation", "Documents or BIM files", "Something else"];
const PRODUCT_OPTIONS = [...PRODUCTS.map((p) => ({ value: p.name, label: p.name })), { value: "Not sure yet", label: "Not sure yet — please advise" }];

export function EnquiryForm() {
  const params = useSearchParams();
  const pre = PRODUCTS.find((p) => p.slug === params.get("product"))?.name;
  const preType = params.get("type") === "documents" ? REQUEST_TYPES[3] : undefined;
  const bay = params.get("bay");
  const preMessage = bay ? `I would like a quotation for a loading bay with: ${bay}.` : undefined;
  const f = useFormState("sales", ["name", "company", "email", "phone", "emirate", "type", "product"]);
  const e = f.errors;

  if (f.state === "sent") return <Success kind="sales" onReset={() => f.setState("idle")} />;

  return (
    <form noValidate onSubmit={f.onSubmit} className="relative">
      <ErrorSummary errors={e} refEl={f.summary} failed={f.state === "failed"} />
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Full name" required error={e.name}>
          {(p) => <input {...p} autoComplete="name" className="field" />}
        </Field>
        <Field name="company" label="Company" required error={e.company}>
          {(p) => <input {...p} autoComplete="organization" className="field" />}
        </Field>
        <Field name="email" label="Email" required error={e.email}>
          {(p) => <input {...p} type="email" autoComplete="email" inputMode="email" className="field" placeholder="name@company.ae" />}
        </Field>
        <Field name="phone" label="Phone" required error={e.phone} hint="Include the country code, e.g. +971.">
          {(p) => <input {...p} type="tel" autoComplete="tel" inputMode="tel" className="field" placeholder="+971 50 123 4567" />}
        </Field>
        <Field name="emirate" label="Emirate / project location" required error={e.emirate}>
          {(p) => <Select {...p} options={EMIRATES} placeholder="Select emirate" />}
        </Field>
        <Field name="type" label="Request type" required error={e.type}>
          {(p) => <Select {...p} options={REQUEST_TYPES} placeholder="Select request type" defaultValue={preType} />}
        </Field>
        <Field name="product" label="Product" required error={e.product}>
          {(p) => <Select {...p} options={PRODUCT_OPTIONS} placeholder="Select product" defaultValue={pre ?? (bay ? "Not sure yet" : undefined)} />}
        </Field>
        <Field name="timeline" label="Timeline">
          {(p) => <Select {...p} options={["As soon as possible", "Within 3 months", "3–6 months", "6–12 months", "Just researching"]} placeholder="When do you need it?" />}
        </Field>
        <Field name="message" label="Project details" className="sm:col-span-2" hint="Number of bays, building type, temperature control, existing equipment…">
          {(p) => <textarea {...p} rows={5} className="field resize-y" defaultValue={preMessage} />}
        </Field>
        <div className="sm:col-span-2">
          <Consent error={e.consent} />
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <SubmitButton loading={f.state === "sending"}>Send enquiry</SubmitButton>
        <p className="text-[13px] text-muted">Goes directly to the Dubai sales team.</p>
      </div>
    </form>
  );
}

/* ----------------------------------------------------- Service form */

const URGENCY = [
  { value: "Breakdown — bay out of use", label: "Breakdown", desc: "The bay cannot be used.", tone: "urgent" as const },
  { value: "Fault — bay still working", label: "Fault", desc: "Working, but needs attention." },
  { value: "Planned maintenance or inspection", label: "Maintenance", desc: "Schedule an inspection or service." },
  { value: "Spare parts", label: "Spare parts", desc: "I need a part identified or supplied." },
];

export function ServiceForm() {
  const [urgency, setUrgency] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const f = useFormState("service", ["name", "phone", "email", "site", "emirate", "equipment", "fault"], (fd, e) => {
    if (!urgency) e.urgency = "Choose how urgent this is.";
    const big = files.find((x) => x.size > 10 * 1024 * 1024);
    if (big) e.photos = `${big.name} is larger than 10 MB.`;
    fd.delete("photos");
    files.forEach((x) => fd.append("photos", x));
  });
  const e = f.errors;

  if (f.state === "sent")
    return (
      <Success
        kind="service"
        onReset={() => {
          f.setState("idle");
          setFiles([]);
          setUrgency("");
        }}
      />
    );

  return (
    <form noValidate onSubmit={f.onSubmit} className="relative">
      <ErrorSummary errors={e} refEl={f.summary} failed={f.state === "failed"} />
      <Honeypot />
      <div className="grid gap-6">
        <ChoiceCards name="urgency" legend="How urgent is it?" options={URGENCY} value={urgency} onChange={setUrgency} error={e.urgency} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="name" label="Full name" required error={e.name}>
            {(p) => <input {...p} autoComplete="name" className="field" />}
          </Field>
          <Field name="company" label="Company">
            {(p) => <input {...p} autoComplete="organization" className="field" />}
          </Field>
          <Field name="phone" label="Phone" required error={e.phone} hint="The number the engineer should call.">
            {(p) => <input {...p} type="tel" autoComplete="tel" inputMode="tel" className="field" placeholder="+971 50 123 4567" />}
          </Field>
          <Field name="email" label="Email" required error={e.email}>
            {(p) => <input {...p} type="email" autoComplete="email" inputMode="email" className="field" />}
          </Field>
          <Field name="site" label="Site name and address" required error={e.site}>
            {(p) => <input {...p} className="field" placeholder="Warehouse, area, street" />}
          </Field>
          <Field name="emirate" label="Emirate" required error={e.emirate}>
            {(p) => <Select {...p} options={EMIRATES} placeholder="Select emirate" />}
          </Field>
          <Field name="equipment" label="Equipment type" required error={e.equipment}>
            {(p) => <Select {...p} options={[...PRODUCTS.map((x) => x.name), "Not sure"]} placeholder="Select equipment" />}
          </Field>
          <Field name="identifier" label="Serial number or bay number" hint="Found on the type plate. Helps us bring the right parts.">
            {(p) => <input {...p} className="field" placeholder="e.g. SN 123456 / Bay 14" />}
          </Field>
          <Field name="fault" label="What is happening?" required error={e.fault} className="sm:col-span-2">
            {(p) => <textarea {...p} rows={4} className="field resize-y" placeholder="Describe the fault, any error codes and when it started." />}
          </Field>
        </div>

        {/* Photo upload */}
        <div>
          <p className="label">
            Photos of the fault <span className="font-normal text-muted">(optional, up to 5)</span>
          </p>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            onDragOver={(ev) => ev.preventDefault()}
            onDrop={(ev) => {
              ev.preventDefault();
              setFiles((cur) => [...cur, ...Array.from(ev.dataTransfer.files).filter((x) => x.type.startsWith("image/"))].slice(0, 5));
            }}
            className="group flex w-full flex-col items-center justify-center gap-2 border border-dashed border-ink/30 bg-card px-6 py-8 text-center transition-colors hover:border-ink hover:bg-paper-2"
          >
            <ImagePlus className="size-7 text-signal transition-transform group-hover:-translate-y-1" aria-hidden />
            <span className="text-[14.5px] font-semibold">Add photos</span>
            <span className="text-[12.5px] text-muted">Drag and drop or tap to choose · JPG, PNG or HEIC · max 10 MB each</span>
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            aria-label="Add photos of the fault"
            onChange={(ev) => setFiles((cur) => [...cur, ...Array.from(ev.target.files ?? [])].slice(0, 5))}
          />
          {e.photos && <p className="mt-1.5 text-[13px] font-medium text-signal-ink">{e.photos}</p>}
          <ul className="mt-3 flex flex-wrap gap-2">
            <AnimatePresence>
              {files.map((file, i) => (
                <motion.li
                  key={file.name + i}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center gap-2 border border-line bg-card py-1.5 pl-3 pr-1.5 text-[13px]"
                >
                  <span className="max-w-[180px] truncate">{file.name}</span>
                  <button type="button" aria-label={`Remove ${file.name}`} onClick={() => setFiles((cur) => cur.filter((_, k) => k !== i))} className="grid size-6 place-items-center hover:bg-ink hover:text-white">
                    <X className="size-3.5" />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>

        <Consent error={e.consent} />
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <SubmitButton loading={f.state === "sending"} variant="ink">
          Send service request
        </SubmitButton>
        <p className="text-[13px] text-muted">Goes to the service team — kept separate from sales enquiries.</p>
      </div>
    </form>
  );
}
