import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { LegalSheet } from "@/components/heroes/legal-sheet";
import { siteConfig } from "@/data/site";

const privacyDescription =
  "Read the TechVenura privacy policy template explaining how project enquiry data is collected, used, stored and protected.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: privacyDescription,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | TechVenura",
    description: privacyDescription,
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="This page is a template and should be reviewed by legal counsel before launch."
        visual={<LegalSheet />}
      />
      <article className="container-page max-w-3xl space-y-8 py-16 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground">Information we collect</h2>
          <p className="mt-3">
            When you submit our contact form, we collect the details you provide such as your name,
            email address, company, project type, budget range, timeline, subject, and message. We
            also collect basic technical information needed to deliver the website securely.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground">How we use it</h2>
          <p className="mt-3">
            We use your information to respond to enquiries, discuss potential work, and improve
            our services. We do not sell your personal information.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground">Retention and security</h2>
          <p className="mt-3">
            We keep enquiry data only as long as needed for our communication and legal obligations,
            and apply reasonable technical and organisational safeguards.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground">Your rights</h2>
          <p className="mt-3">
            You may request access to, correction of, or deletion of your personal information by
            emailing <a className="font-semibold text-primary hover:underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground">Contact</h2>
          <p className="mt-3">
            Questions about this policy can be sent to {siteConfig.email}.
          </p>
        </section>
      </article>
    </>
  );
}
