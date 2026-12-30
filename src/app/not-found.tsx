import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
<<<<<<< Updated upstream
      <Logo ripple />
      <p className="mt-10 font-heading text-7xl font-extrabold tracking-tight gradient-text sm:text-8xl">
        404
      </p>
      <h1 className="mt-4 font-heading text-2xl font-bold sm:text-3xl">This page drifted downstream</h1>
=======
      <Logo />
      <p className="mt-10 font-heading text-6xl font-semibold tracking-tight gradient-text">
        404
      </p>
      <h1 className="mt-4 font-heading text-2xl font-semibold sm:text-3xl">Page not found.</h1>
>>>>>>> Stashed changes
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on course.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </section>
  );
}
