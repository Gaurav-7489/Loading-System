import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { SITE, abs } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use", alternates: { canonical: abs("/terms/") } };

export default function Terms() {
  return (
    <LegalPage crumb="Terms" title="Terms of use" intro="The terms that apply when you use this website and download documents from it.">
      <h2>Use of this website</h2>
      <p>This website gives general information about {SITE.name} and the {SITE.group.name} product range. It is not an offer to sell.</p>
      <h2>Product information</h2>
      <p>
        Specifications, dimensions and certifications are confirmed in writing with each quotation from the current group datasheet. Illustrations are
        schematic.
      </p>
      <h2>Downloaded documents</h2>
      <p>
        Brochures, datasheets, drawings and BIM objects are provided for planning and specification. Check the date or version on each document and
        ask us for the latest edition before using it for construction or procurement.
      </p>
      <h2>Liability</h2>
      <p>We take care to keep this site accurate, but we are not liable for decisions made only on the basis of information on this website.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Emirate of Dubai and the federal laws of the United Arab Emirates.</p>
    </LegalPage>
  );
}
