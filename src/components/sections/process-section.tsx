import { SectionHeading } from "@/components/shared/section-heading";

const steps = [
  {
    number: "01",
    title: "Discover",
    text: "We learn your goals, users, and constraints, then align on a focused scope.",
  },
  {
    number: "02",
    title: "Design",
    text: "Structure, flows, and visuals come together into a clear product direction.",
  },
  {
    number: "03",
    title: "Build",
    text: "We engineer in clean iterations with performance and quality built in.",
  },
  {
    number: "04",
    title: "Launch",
    text: "Thorough testing, smooth release, and a confident handover to production.",
  },
  {
    number: "05",
    title: "Support",
    text: "Monitoring, improvements, and ongoing partnership as your product grows.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="process-heading" data-gsap-process>
      <div className="container-page">
        <SectionHeading
          eyebrow="How we work"
          title="A process that keeps moving"
          description="Five clear stages designed to reduce uncertainty and keep momentum flowing."
          align="center"
          className="mb-14"
        />

        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-6 left-0 hidden h-16 w-full lg:block"
            data-gsap-process-line
          >
            <path
              d="M0 30C80 4 140 56 220 30S360 4 440 30S580 56 660 30S800 4 880 30S960 50 1000 30"
              fill="none"
              stroke="var(--border)"
              strokeWidth="3"
            />
            <path
              d="M0 30C80 4 140 56 220 30S360 4 440 30S580 56 660 30S800 4 880 30S960 50 1000 30"
              fill="none"
              stroke="url(#process-gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              data-gsap-process-path
            />
            <defs>
              <linearGradient id="process-gradient" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1363DF" />
                <stop offset="50%" stopColor="#47B5FF" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute top-3 bottom-3 left-5 w-0.5 bg-border lg:hidden" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 w-0.5 origin-top bg-gradient-to-b from-blue via-aqua to-cyan lg:hidden"
            data-gsap-process-mobile-line
          />

          <ol className="grid gap-6 lg:grid-cols-5 lg:gap-5">
            {steps.map((step) => (
              <li
                key={step.number}
                className="relative pl-14 lg:pl-0"
                data-gsap-process-step
              >
                <span className="absolute top-0 left-0 flex size-11 items-center justify-center rounded-full border-2 border-primary/40 bg-background font-heading text-xs font-extrabold text-primary lg:static lg:mb-10 lg:size-14 lg:text-sm">
                  {step.number}
                </span>
                <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-[0_12px_36px_-26px_rgba(6,40,61,0.35)] sm:p-6">
                  <h3 className="font-heading text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
