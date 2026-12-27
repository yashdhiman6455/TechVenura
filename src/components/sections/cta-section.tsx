import Link from "next/link";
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
    </section>
  );
}
