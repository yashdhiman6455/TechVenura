import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { WorkGrid } from "@/components/sections/work-grid";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Browse TechVenura case studies across web, mobile, design, AI, and cloud projects.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
<<<<<<< Updated upstream
        eyebrow="Our work"
        title="Ideas turned into working products."
        description="A curated set of placeholder case studies. Replace them with your real projects in src/data/projects.ts."
=======
        title="Concept projects in web, mobile, AI and cloud"
        description="Explore how we plan, design and build software for web, mobile, AI and cloud."
>>>>>>> Stashed changes
      />
      <section className="container-page py-16 sm:py-20">
        <WorkGrid />
      </section>
      <CtaSection />
    </>
  );
}
