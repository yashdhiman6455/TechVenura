import type { Metadata } from "next";
import { Check, Clock, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { ContactForm } from "@/components/sections/contact-form";
import { Card, CardContent } from "@/components/ui/card";
<<<<<<< Updated upstream
=======
import {
  Reveal,
  ScrollApertureReveal,
} from "@/components/shared/motion-primitives";
>>>>>>> Stashed changes
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with TechVenura. Tell us about your goals and timeline.",
  alternates: { canonical: "/contact" },
};

const reasons = [
  {
    icon: ShieldCheck,
    title: "Clear from the start",
    text: "We align on scope and priorities before writing code, so there are no surprises.",
  },
  {
    icon: Clock,
    title: "Fast, thoughtful delivery",
    text: "Short feedback loops and measurable progress at every step.",
  },
  {
    icon: Check,
    title: "Built to last",
    text: "Maintainable architecture, accessible UI, and performance treated as core features.",
  },
];

export default function ContactPage() {
  const whatsappHref = siteConfig.whatsappHref;

  return (
    <>
      <PageHeader
<<<<<<< Updated upstream
        eyebrow="Get in touch"
        title="Let's start something that flows."
        description="Tell us what you're building, where you're headed, and what's in the way. We'll take it from there."
      />
      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <Card className="p-6 sm:p-10">
            <h2 className="font-heading text-2xl font-bold">Project enquiry</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Fill in a few details and we&apos;ll get back to you.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Card>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-ocean to-blue p-7 text-foam sm:p-9">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-aqua">Why TechVenura</p>
              <h2 className="mt-4 font-heading text-2xl font-bold">
                A calmer, clearer way to build.
              </h2>
              <ul className="mt-6 space-y-5">
                {reasons.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-aqua">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-heading text-sm font-bold">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-foam/80">{item.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <Card className="p-6 sm:p-8">
              <h2 className="font-heading text-lg font-bold">Direct channels</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 rounded-xl text-foreground transition-colors hover:text-primary"
                  >
                    <Mail className="size-4 text-primary" aria-hidden="true" />
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                    className="flex items-center gap-3 rounded-xl text-foreground transition-colors hover:text-primary"
                  >
                    <Phone className="size-4 text-primary" aria-hidden="true" />
                    {siteConfig.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl text-foreground transition-colors hover:text-primary"
                  >
                    <MessageCircle className="size-4 text-primary" aria-hidden="true" />
                    WhatsApp: {siteConfig.whatsapp}
                  </a>
                </li>
              </ul>
              {siteConfig.address.trim() && (
                <CardContent className="mt-4 px-0 pb-0 text-xs text-muted-foreground">
                  {siteConfig.address}
                </CardContent>
              )}
            </Card>
          </aside>
=======
        title="Tell us about your project"
        description="Share your goals and we'll reply with next steps within one business day."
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
                  <ul className="mt-6 space-y-4 text-sm">
                    <li>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="flex items-center gap-3 text-foreground transition-colors hover:text-accent"
                      >
                        <Mail className="size-4 text-accent" aria-hidden="true" />
                        {siteConfig.email}
                      </a>
                    </li>
                    <li>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                        className="flex items-center gap-3 text-foreground transition-colors hover:text-accent"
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
                        className="flex items-center gap-3 text-foreground transition-colors hover:text-accent"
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
>>>>>>> Stashed changes
        </div>
      </section>
    </>
  );
}
