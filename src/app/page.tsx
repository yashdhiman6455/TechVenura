import type { Metadata } from "next";
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { Hero } from "@/components/sections/hero";
import { ServiceDrop } from "@/components/sections/service-drop";
import { TechStrip } from "@/components/sections/tech-strip";
import { ServicesSection } from "@/components/sections/services-section";
import { WhySection } from "@/components/sections/why-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { VideoReveal } from "@/components/reveals/video-reveal";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";
import { ExpandOnScroll } from "@/components/premium/expand-on-scroll";
import { ZoomThrough } from "@/components/premium/zoom-through";
import { siteConfig } from "@/data/site";

const homeTitle = "Web, Mobile App & AI Development Company | TechVenura";
const homeDescription =
  "TechVenura builds fast websites, mobile apps, AI automation and cloud systems for growing businesses. Tell us about your project today.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
  },
};

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: homeDescription,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.email,
      telephone: siteConfig.phone,
      url: siteConfig.whatsappHref,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <RouteViewTransition>
        <Hero />
        <TechStrip />
        <ServiceDrop />
        <ServicesSection />
        <VideoReveal />
        <WhySection />
        <ProcessSection />
        <ZoomThrough
          caption="See what we build"
          before="Bui"
          stem="l"
          after="t"
          image="/images/editorial/project-atlas.jpg"
        />
        <ProjectsSection />
        <FaqSection />
        <ExpandOnScroll under="bg-background">
          <CtaSection />
        </ExpandOnScroll>
      </RouteViewTransition>
    </>
  );
}
