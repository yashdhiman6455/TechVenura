import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { ScrollParallax } from "@/components/shared/motion-primitives";
import { faqs } from "@/data/faqs";

export function FaqSection() {
  return (
    <Section aria-labelledby="faq-heading">
      <div className="grid items-start grid-gap lg:grid-cols-12">
        <div className="lg:sticky lg:top-20 lg:col-span-5">
          <ScrollParallax offset={22}>
            <SectionHeading
              eyebrow="Common Questions"
              title="Frequently asked questions"
              italicPhrase="asked questions"
              description="Straight answers on how we scope, build and support software for your business."
            />
          </ScrollParallax>
        </div>
        <div className="lg:col-span-7">
          <FaqAccordion items={faqs} />
        </div>
      </div>
    </Section>
  );
}
