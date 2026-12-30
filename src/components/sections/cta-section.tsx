import Link from "next/link";
<<<<<<< Updated upstream
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";
import { Magnetic } from "@/components/shared/magnetic";

export function CtaSection() {
  return (
    <section className="container-page" aria-labelledby="cta-heading">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ocean via-blue to-[#0E4EA2] px-6 py-16 text-center text-foam sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 size-96 -translate-x-1/2 rounded-full bg-aqua/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-2xl">
          <div className="mb-6 flex justify-center">
            <Logo variant="white" ripple />
          </div>
          <h2 id="cta-heading" className="font-heading text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Ready to make your next idea flow?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-foam/80 sm:text-lg">
            Share your goals with us and let&apos;s build something clear, fast, and built to last.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <Button asChild size="lg" className="bg-foam text-ocean hover:bg-white">
                <Link href="/contact">
                  Start a Project <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline" className="border-white/35 bg-white/10 text-white hover:bg-white/20">
                <Link href="mailto:dyash6455@gmail.com">
                  <MessageCircle className="size-4" aria-hidden="true" /> Email Us
                </Link>
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
=======
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CurrentField } from "@/components/shared/current-field";
import { Magnetic } from "@/components/shared/magnetic";
import { AnimatedArrow, KineticText, Reveal } from "@/components/shared/motion-primitives";
import { siteConfig } from "@/data/site";

export function CtaSection() {
  const ref = React.useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 15%"] });
  // Opens from an inset card to the full width of the screen.
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(12% 9% 0% 9% round 40px)", "inset(0% 0% 0% 0% round 0px)"],
  );

  return (
    <section ref={ref} aria-labelledby="cta-heading" className="relative bg-background">
      <motion.div
        style={reduceMotion ? undefined : { clipPath }}
        className="dark relative flex min-h-[72svh] flex-col overflow-hidden bg-background text-foreground"
      >
        <div className="container-page relative z-10 pt-[clamp(5rem,12svh,7.5rem)] text-center">
          <KineticText
            id="cta-heading"
            as="h2"
            mode="inView"
            text="Have a project in mind? Let's talk."
            className="heading-page mx-auto max-w-[14em]"
          />
          <Reveal>
            <p className="mx-auto mt-5 max-w-xl text-lead text-muted-foreground">
              Share your idea and we&apos;ll suggest a practical way to get started.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Magnetic strength={0.14}>
                <Button asChild size="lg">
                  <Link href="/contact" transitionTypes={["nav-forward"]}>
                    <span>Start a project</span>
                    <AnimatedArrow className="size-5" />
                  </Link>
                </Button>
              </Magnetic>
              <Magnetic strength={0.12}>
                <Button asChild variant="outline" size="lg">
                  <a href={`mailto:${siteConfig.email}`}>
                    <Mail className="size-5" aria-hidden="true" />
                    <span>Email us</span>
                  </a>
                </Button>
              </Magnetic>
            </div>
          </Reveal>
        </div>
        <div className="relative min-h-48 flex-1">
          <div className="absolute inset-0">
            <CurrentField merge={0.5} />
          </div>
        </div>
      </motion.div>
>>>>>>> Stashed changes
    </section>
  );
}
