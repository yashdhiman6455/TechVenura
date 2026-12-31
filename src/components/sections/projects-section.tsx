import Link from "next/link";
<<<<<<< Updated upstream
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/sections/project-card";
import {
  AnimatedArrow,
  Reveal,
  ScrollCascadeDeck,
  ScrollCurtainGate,
  ScrollGlowBackdrop,
} from "@/components/shared/motion-primitives";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <Section
      tone="dark"
      bordered="both"
      container={false}
      className="overflow-hidden"
=======
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { Magnetic } from "@/components/shared/magnetic";
import { AnimatedArrow } from "@/components/shared/motion-primitives";
import { projects, type Project } from "@/data/projects";
import { ScrollTrigger } from "@/lib/motion";
import { cn } from "@/lib/utils";

const FILM_QUERY =
  "(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";

function useFilmMode() {
  return React.useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(FILM_QUERY);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(FILM_QUERY).matches,
    () => false,
  );
}

function ProjectFrame({
  project,
  drift,
  blur,
}: {
  project: Project;
  blur: MotionValue<string> | undefined;
  drift: MotionValue<string> | undefined;
}) {
  return (
    <article className="group relative w-[84vw] max-w-[30rem] shrink-0 snap-start sm:w-[62vw] lg:w-[calc(52svh*16/9)] lg:max-w-[70vw]">
      <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-card lg:aspect-[16/9]">
          <motion.div style={{ x: drift, filter: blur }} className={cn("absolute inset-0", drift && "-inset-x-[8%]")}>
            <Image
              src={project.image}
              alt=""
              fill
              quality={95}
              sizes="(max-width: 640px) 84vw, (max-width: 1024px) 62vw, 70vw"
              className="object-cover transition-transform duration-1000 ease-(--ease-fluid) group-hover:scale-[1.04]"
            />
          </motion.div>
        </div>
      </ViewTransition>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="heading-h3">
            <Link
              href={`/work/${project.slug}`}
              transitionTypes={["nav-forward"]}
              data-morph
              className="after:absolute after:inset-0 after:rounded-2xl"
            >
              {project.name}
            </Link>
          </h3>
          <p className="mt-1.5 max-w-lg text-muted-foreground">{project.summary}</p>
        </div>
        <span className="shrink-0 pt-1 font-medium text-accent">{project.category}</span>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const film = useFilmMode();
  const [travel, setTravel] = React.useState(0);

  // How far the strip has to move for its last frame to arrive.
  React.useEffect(() => {
    const track = trackRef.current;
    if (!film || !track) return;
    const measure = () => {
      setTravel(Math.max(0, track.scrollWidth - document.documentElement.clientWidth));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, [film]);

  const distance = film ? travel : 0;

  // The section's height changed, so triggers below it need new positions.
  React.useEffect(() => {
    ScrollTrigger.refresh();
  }, [distance]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (value) => -value * distance);
  const drift = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  // Pictures smear along the way they travel, and only while they travel fast.
  const smearRef = React.useRef<SVGFEGaussianBlurElement>(null);
  const smear = useSpring(
    useTransform(useVelocity(x), (speed) => Math.min(12, Math.max(0, Math.abs(speed) - 500) / 170)),
    { stiffness: 260, damping: 34 },
  );
  const blur = useTransform(smear, (value): string => (value > 0.3 ? "url(#film-smear)" : "none"));
  useMotionValueEvent(smear, "change", (value) => {
    smearRef.current?.setAttribute("stdDeviation", `${Math.max(0, value).toFixed(1)} 0`);
  });

  // Tabbing to a frame that is off screen scrolls the strip to it.
  const onFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    const section = sectionRef.current;
    const frame = event.target.closest("article");
    if (!distance || !section || !frame || !event.target.matches(":focus-visible")) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + Math.min(distance, Math.max(0, frame.offsetLeft - 80)) });
  };

  return (
    <section
      ref={sectionRef}
>>>>>>> Stashed changes
      aria-labelledby="projects-heading"
    >
      <svg aria-hidden="true" className="absolute size-0">
        <filter id="film-smear" x="-10%" width="120%" y="0" height="100%">
          <feGaussianBlur ref={smearRef} stdDeviation="0 0" />
        </filter>
      </svg>
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]"
      />
      <div aria-hidden="true" className="bg-noise-overlay pointer-events-none absolute inset-0" />
      <ScrollGlowBackdrop variant="emerald" />

      <div className="container-page relative">
        <div className="section-header-gap flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            tone="light"
            eyebrow="Featured Builds"
            title="Concept projects that show how we work"
            italicPhrase="how we work"
            description="Explore how we plan, design and build software for web, mobile, AI and cloud."
            className="max-w-2xl"
          />
<<<<<<< Updated upstream
          <Reveal y={18} delay={0.1} className="w-fit shrink-0">
            <Button asChild variant="inverse-outline" size="sm">
              <Link href="/work" transitionTypes={["nav-forward"]}>
                <span>View All Work</span>
                <AnimatedArrow className="size-3.5" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <ScrollCurtainGate>
          <div className="grid items-stretch grid-gap sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <ScrollCascadeDeck
                key={project.slug}
                column={index}
                className="h-full"
              >
                <ProjectCard project={project} index={index} surface="dark" />
              </ScrollCascadeDeck>
=======
          <Magnetic className="w-fit shrink-0">
            <Button asChild variant="outline">
              <Link href="/work" transitionTypes={["nav-forward"]}>
                <span>View all work</span>
                <AnimatedArrow />
              </Link>
            </Button>
          </Magnetic>
        </div>

        <div
          onFocus={onFocus}
          className={cn(!film && "snap-x snap-mandatory scroll-px-(--container-px) overflow-x-auto pb-4")}
        >
          <motion.div
            ref={trackRef}
            style={film ? { x } : undefined}
            className="relative flex w-max gap-6 px-[max(var(--container-px),calc((100vw-var(--container-max))/2+var(--container-px)))] lg:gap-10"
          >
            {projects.map((project) => (
              <ProjectFrame key={project.slug} project={project} drift={film ? drift : undefined} blur={film ? blur : undefined} />
>>>>>>> Stashed changes
            ))}
          </div>
<<<<<<< Updated upstream
        </ScrollCurtainGate>
=======
        )}
>>>>>>> Stashed changes
      </div>
    </Section>
  );
}
