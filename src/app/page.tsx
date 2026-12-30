import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { ServiceDrop } from "@/components/sections/service-drop";
import { TechStrip } from "@/components/sections/tech-strip";
import { ServicesSection } from "@/components/sections/services-section";
import { WhySection } from "@/components/sections/why-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "TechVenura | Software Engineering, Design & AI",
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
<<<<<<< Updated upstream
      <Hero />
      <TechStrip />
      <ServicesSection />
      <WhySection />
      <ProcessSection />
      <ProjectsSection />
      <FaqSection />
      <CtaSection />
=======
      <RouteViewTransition>
        <Hero />
        <TechStrip />
        <ServiceDrop />
        <ServicesSection />
        <WhySection />
        <ProcessSection />
        <ProjectsSection />
        <FaqSection />
        <CtaSection />
      </RouteViewTransition>
>>>>>>> Stashed changes
    </>
  );
}
