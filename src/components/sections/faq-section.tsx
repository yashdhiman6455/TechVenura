import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { faqs } from "@/data/faqs";

export function FaqSection() {
  return (
    <Section aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          align="center"
          eyebrow="Common Questions"
          title="Frequently asked questions"
          italicPhrase="asked questions"
          description="Straight answers on how we scope, build and support software for your business."
          className="section-header-gap"
        />
        <FaqAccordion items={faqs} />
      </div>
    </Section>
  );
}
