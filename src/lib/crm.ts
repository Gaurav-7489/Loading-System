/**
 * Enquiry → CRM contract.
 *
 * The live UAE site sends quotations through a Pardot (Account Engagement)
 * *form* — go.loading-systems.com/l/709633/2022-11-01/pw75b — which is
 * protected by reCAPTCHA and cannot accept posts from another page. The
 * on-site forms therefore post a JSON payload to NEXT_PUBLIC_FORM_ENDPOINT, a
 * small server endpoint owned by the CRM team that:
 *
 *   1. validates the payload server-side and checks the anti-spam token,
 *   2. forwards it to a Pardot *Form Handler* using the field names below
 *      (same prospect fields as the live form, so CRM routing is unchanged),
 *   3. answers 2xx JSON `{ ok: true, reference?: string }` on success, or
 *      4xx/5xx JSON `{ ok: false, error: string }` on failure.
 *
 * Until that endpoint exists, visitors are offered the live Pardot form (the
 * current working destination) and an email fallback, so no enquiry is lost.
 * See docs/CRM-HANDOVER.md for the exact changes the form owner must make.
 */
import { COUNTRIES } from "./countries";

export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export type EnquiryKind = "quote" | "service" | "advice";

/** Field names of the live Pardot quotation form (pw75b). Reuse them in the Form Handler mapping. */
export const PARDOT_QUOTE_FIELDS = {
  firstName: "709633_172311pi_709633_172311",
  lastName: "709633_172314pi_709633_172314",
  email: "709633_172317pi_709633_172317",
  country: "709633_184039pi_709633_184039",
  projectLocation: "709633_172323pi_709633_172323", // labelled "Zip (project location)" on the live form
  phone: "709633_172326pi_709633_172326",
  company: "709633_172320pi_709633_172320",
  comments: "709633_172329pi_709633_172329",
  emailOptIn: "709633_172332pi_709633_172332_1744497", // value "1744497" when ticked; must be OPTIONAL
} as const;

export type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  landing_page?: string;
  referrer?: string;
};

const ATTR_KEY = "lsme-attribution";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"] as const;

/** First-touch attribution, kept for the session so it reaches the CRM with the enquiry. */
export function captureAttribution() {
  try {
    if (sessionStorage.getItem(ATTR_KEY)) return;
    const q = new URLSearchParams(location.search);
    const a: Attribution = { landing_page: location.pathname + location.search, referrer: document.referrer || undefined };
    for (const k of UTM) {
      const v = q.get(k);
      if (v) a[k] = v.slice(0, 200);
    }
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(a));
  } catch {
    /* storage unavailable — attribution is optional */
  }
}

export function readAttribution(): Attribution {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR_KEY) || "{}");
  } catch {
    return {};
  }
}

export type EnquiryPayload = {
  kind: EnquiryKind;
  /** Routing hint for the endpoint (CRM assignment rule / inbox). */
  route: "sales" | "service" | "technical";
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  countryPardotValue?: string;
  /** Emirate (UAE) or city/region elsewhere — mapped to the Pardot "project location" field. */
  projectLocation: string;
  product?: string;
  message: string;
  details: Record<string, string>;
  /** Marketing e-mail opt-in. Optional and independent of enquiry processing. */
  marketingOptIn: boolean;
  attribution: Attribution;
  page: string;
  submittedAt: string;
};

export function toPardotFields(p: EnquiryPayload): Record<string, string> {
  const f = PARDOT_QUOTE_FIELDS;
  const extra = Object.entries(p.details)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  return {
    [f.firstName]: p.firstName,
    [f.lastName]: p.lastName,
    [f.email]: p.email,
    [f.country]: p.countryPardotValue ?? COUNTRIES.find((c) => c.name === p.country)?.pardot ?? "",
    [f.projectLocation]: p.projectLocation,
    [f.phone]: p.phone,
    [f.company]: p.company,
    [f.comments]: [`[${p.kind}] ${p.product ? `Product: ${p.product}\n` : ""}${p.message}`, extra].filter(Boolean).join("\n\n"),
    ...(p.marketingOptIn ? { [f.emailOptIn]: "1744497" } : {}),
  };
}

export class SubmitError extends Error {
  constructor(
    public reason: "network" | "server" | "rejected",
    message?: string,
  ) {
    super(message ?? reason);
  }
}

/** POST to the configured endpoint. Throws SubmitError on failure so the form can offer a retry. */
export async function sendEnquiry(payload: EnquiryPayload, signal?: AbortSignal): Promise<{ reference?: string }> {
  let res: Response;
  try {
    res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...payload, pardot: toPardotFields(payload) }),
      signal,
    });
  } catch {
    throw new SubmitError("network");
  }
  let body: { ok?: boolean; reference?: string; error?: string } = {};
  try {
    body = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (res.status >= 400 && res.status < 500) throw new SubmitError("rejected", body.error);
  if (!res.ok || body.ok === false) throw new SubmitError("server", body.error);
  return { reference: body.reference };
}
