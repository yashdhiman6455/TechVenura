import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { faqs } from "@/data/faqs";

export function FaqSection() {
  return (
    <Section aria-labelledby="faq-heading">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <SectionHeading
          id="faq-heading"
          title="Frequently asked questions"
          description="Straight answers on how we scope, build and support software for your business."
          className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
        />
        <div className="lg:col-span-7">
          <FaqAccordion items={faqs} />
        </div>
      </div>
    </Section>
  );
}
