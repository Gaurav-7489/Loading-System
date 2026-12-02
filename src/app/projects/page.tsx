import type { Metadata } from "next";
import { PageHero } from "@/components/sections/blocks";
import { ProjectsFilter } from "@/components/sections/ProjectsFilter";

export const metadata: Metadata = {
  title: "Projects — UAE and GCC loading-bay references",
  description: "Loading-bay projects in the UAE and GCC, including the IKEA Dubai South distribution centre with 134 dock openings.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Projects" }]}
        eyebrow="03 · Projects"
        title={"Proof, one\nproject at a time."}
        accent={["Proof,"]}
        intro={<p>UAE and GCC references, each with its location, scope and scale — published with our customers’ permission.</p>}
      />
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <ProjectsFilter />
        </div>
      </section>
    </>
  );
}
