import type { Metadata } from "next";
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { PageHeader } from "@/components/shared/page-header";
import { WorkWall } from "@/components/heroes/work-wall";
import { PortfolioZoom } from "@/components/reveals/portfolio-zoom";
import { WorkGrid } from "@/components/sections/work-grid";
import { CtaSection } from "@/components/sections/cta-section";

const workTitle = "Web, Mobile, AI & Cloud Concept Projects | TechVenura";
const workDescription =
  "Explore concept projects across websites, mobile apps, AI workflows and cloud hosting showing how TechVenura plans and builds software.";

export const metadata: Metadata = {
  title: { absolute: workTitle },
  description: workDescription,
  alternates: { canonical: "/work" },
  openGraph: {
    title: workTitle,
    description: workDescription,
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <RouteViewTransition>
      <PageHeader
<<<<<<< Updated upstream
        eyebrow="Selected Work"
        title="Concept projects in web, mobile, AI and cloud"
        description="Explore how we plan, design and build software for web, mobile, AI and cloud."
      />
=======
        title="Concept projects in web, mobile, AI and cloud"
        description="Explore how we plan, design and build software for web, mobile, AI and cloud."
        visual={<WorkWall />}
        bleed
      />
      <PortfolioZoom />
>>>>>>> Stashed changes
      <section className="overflow-x-clip py-12 sm:py-16">
        <div className="container-page">
          <WorkGrid />
        </div>
      </section>
<<<<<<< Updated upstream
      <CtaSection />
=======
      <CtaSection
        title="Your project could be next."
        text="Share your goal and we'll show you how we would approach it."
      />
>>>>>>> Stashed changes
    </RouteViewTransition>
  );
}
