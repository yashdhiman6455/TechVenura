import { SectionHeading } from "@/components/shared/section-heading";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { faqs } from "@/data/faqs";

export function FaqSection() {
  return (
<<<<<<< Updated upstream
    <section className="py-20 sm:py-28" aria-labelledby="faq-heading">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered clearly"
          description="A few things teams usually ask before we start. Still curious? Reach out anytime."
=======
    <Section aria-labelledby="faq-heading">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <SectionHeading
          id="faq-heading"
          title="Frequently asked questions"
          description="Straight answers on how we scope, build and support software for your business."
          className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
>>>>>>> Stashed changes
        />
        <div className="lg:col-span-7">
          <FaqAccordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
