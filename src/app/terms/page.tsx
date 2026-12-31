import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { LegalSheet } from "@/components/heroes/legal-sheet";
import { siteConfig } from "@/data/site";

const termsDescription =
  "Read the TechVenura terms of use template covering informational website browsing, intellectual property and project agreements.";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: termsDescription,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Use | TechVenura",
    description: termsDescription,
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Use"
        description="This page is a template and should be reviewed by legal counsel before launch."
        visual={<LegalSheet />}
      />
      <article className="container-page max-w-3xl space-y-8 py-16 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground">Use of this website</h2>
          <p className="mt-3">
            You may browse this website for information about TechVenura and our services. You agree
            not to misuse the site, attempt to disrupt its operation, or copy its content without
            permission.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground">Informational content</h2>
          <p className="mt-3">
            Content on this website is provided for general information and may change as our
            services evolve. Nothing here forms a binding offer or contract.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground">Engagements</h2>
          <p className="mt-3">
            The scope, deliverables, timelines, and commercial terms of any project are defined in a
            separate written agreement signed by both parties.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground">Contact</h2>
          <p className="mt-3">
            For questions about these terms, email <a className="font-semibold text-primary hover:underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </section>
      </article>
    </>
  );
}
