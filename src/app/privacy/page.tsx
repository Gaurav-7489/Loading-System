import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { SITE, abs } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy notice", alternates: { canonical: abs("/privacy/") } };

export default function Privacy() {
  return (
    <LegalPage crumb="Privacy" title="Privacy notice" intro="How we collect and use personal data when you use this website or contact us.">
      <p>
        This notice explains how {SITE.name} (“we”) handles personal data. It is written to meet the UAE Personal Data Protection Law (Federal
        Decree-Law No. 45 of 2021) and, where it applies, the EU General Data Protection Regulation as part of the {SITE.group.name} group.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>Details you send us through a form, email, phone or WhatsApp: name, company, email, phone, location, project or fault details and photos.</li>
        <li>Technical data needed to run the site securely, such as IP address and browser type.</li>
        <li>Analytics data, only if you accept analytics cookies.</li>
      </ul>
      <h2>Why we use it</h2>
      <ul>
        <li>To answer your enquiry, prepare quotations and deliver service.</li>
        <li>To keep the website secure and working.</li>
        <li>To improve the website, where you have consented to analytics.</li>
      </ul>
      <h2>Who we share it with</h2>
      <p>
        Your enquiry may be shared with colleagues in the {SITE.group.name} group who help answer it, and with service providers who host our website
        and email under contract. We do not sell personal data.
      </p>
      <h2>How long we keep it</h2>
      <p>We keep enquiry and service records only as long as needed for the purpose and to meet legal and warranty obligations.</p>
      <h2>Your rights</h2>
      <p>You can ask to access, correct or delete your personal data, or object to its use. Contact us at {SITE.email.sales}.</p>
      <h2>Contact</h2>
      <p>
        {SITE.name}, {SITE.address.lines.join(", ")}. Phone {SITE.phone.display}.
      </p>
    </LegalPage>
  );
}
