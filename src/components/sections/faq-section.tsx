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
<<<<<<< Updated upstream
          className="section-header-gap"
=======
          className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
>>>>>>> Stashed changes
        />
        <FaqAccordion items={faqs} />
      </div>
    </Section>
  );
}
