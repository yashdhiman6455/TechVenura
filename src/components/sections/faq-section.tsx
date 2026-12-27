import { SectionHeading } from "@/components/shared/section-heading";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { faqs } from "@/data/faqs";

export function FaqSection() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="faq-heading">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered clearly"
          description="A few things teams usually ask before we start. Still curious? Reach out anytime."
        />
        <FaqAccordion items={faqs} />
      </div>
    </section>
  );
}
