import type { Metadata } from "next";
import { Check, Clock, Mail, Phone, ShieldCheck } from "lucide-react";
import { socialIcons } from "@/components/brand/social-icons";
import { LetterScene } from "@/components/scenes/letter-scene";
import { PageHeader } from "@/components/shared/page-header";
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { ContactForm } from "@/components/sections/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import {
  Reveal,
  ScrollApertureReveal,
} from "@/components/shared/motion-primitives";
import { siteConfig } from "@/data/site";

const contactTitle = "Contact Us About Your Project | TechVenura";
const contactDescription =
  "Tell TechVenura about your website, app, AI or cloud project. Share your goals and receive next steps within one business day.";

export const metadata: Metadata = {
  title: { absolute: contactTitle },
  description: contactDescription,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: contactTitle,
    description: contactDescription,
    url: "/contact",
  },
};

const reasons = [
  {
    icon: ShieldCheck,
    title: "Clear scope early",
    text: "You get a clear timeline and priorities before we write any code.",
  },
  {
    icon: Clock,
    title: "Weekly progress links",
    text: "Review real working progress every week on a private link.",
  },
  {
    icon: Check,
    title: "Ready for growth",
    text: "Speed, security and accessibility are built in from day one.",
  },
];

export default function ContactPage() {
  const whatsappHref = siteConfig.whatsappHref;

  return (
    <RouteViewTransition>
      <PageHeader
        title="Tell us about your project"
        description="Share your goals and we'll reply with next steps within one business day."
        visual={<LetterScene className="h-72 w-full sm:h-88 lg:h-[27rem] max-lg:[mask-image:linear-gradient(#000_92%,transparent)]" />}
      />
      <section className="relative overflow-x-clip section-padding">
        <div className="container-page relative">
        <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
          <ScrollApertureReveal>
            <Card className="p-6 sm:p-8">
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-[-0.02em]">Project enquiry</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Share a few details and we will reply with a practical starting plan.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </Card>
          </ScrollApertureReveal>

          <aside className="space-y-5">
            <Reveal delay={0.05}>
              <div className="relative overflow-hidden rounded-2xl border border-border dark bg-card p-7 text-foreground sm:p-8">
                  <h2 className="relative font-heading text-2xl font-semibold">
                    A direct way to build software.
                  </h2>
                  <ul className="relative mt-8 divide-y divide-border">
                    {reasons.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-accent/40 text-accent">
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="font-heading text-lg font-medium">{item.title}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <Card className="p-7 sm:p-8">
                  <h2 className="editorial-kicker text-accent">Direct Channels</h2>
                  <ul className="mt-4 text-[0.9375rem] lg:text-sm">
                    <li>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="flex min-h-11 items-center gap-3 text-foreground transition-colors hover:text-accent"
                      >
                        <Mail className="size-4 text-accent" aria-hidden="true" />
                        {siteConfig.email}
                      </a>
                    </li>
                    <li>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                        className="flex min-h-11 items-center gap-3 text-foreground transition-colors hover:text-accent"
                      >
                        <Phone className="size-4 text-accent" aria-hidden="true" />
                        {siteConfig.phone}
                      </a>
                    </li>
                    <li>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-11 items-center gap-3 text-foreground transition-colors hover:text-accent"
                      >
                        <socialIcons.WhatsApp className="size-4 text-accent" />
                        WhatsApp: {siteConfig.whatsapp}
                      </a>
                    </li>
                  </ul>
                  {siteConfig.address.trim() && (
                    <CardContent className="mt-4 px-0 pb-0 text-sm text-muted-foreground">
                      {siteConfig.address}
                    </CardContent>
                  )}
                </Card>
              </Reveal>
            </aside>
        </div>
        </div>
      </section>
    </RouteViewTransition>
  );
}
