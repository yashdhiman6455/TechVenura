import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RiseText } from "@/components/shared/rise-text";
import type { Project } from "@/data/projects";
import { AiScreen, CloudScreen, DesignScreen, PhoneScreen, WebScreen } from "./screens";
import { Tilt } from "./tilt";

const screens = { Web: WebScreen, Mobile: PhoneScreen, Design: DesignScreen, AI: AiScreen, Cloud: CloudScreen };

/** The project's photograph fills the opening, with its product standing in front. */
export function ProjectHero({ project }: { project: Project }) {
  const Screen = screens[project.category];
  return (
    <section className="relative -mt-16 overflow-hidden bg-muted pt-20 pb-10 sm:pb-14">
      <div aria-hidden="true" className="aurora" />
      <div className="container-page relative">
        <div className="dark relative flex min-h-[min(44rem,calc(100svh-8rem))] flex-col justify-between overflow-hidden rounded-2xl bg-background text-foreground">
          <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
            <div className="absolute inset-0">
              <Image
                src={project.image}
                alt={`${project.name} concept project image`}
                fill
                preload
                quality={95}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
          </ViewTransition>
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-background via-background/55 to-background/25 lg:bg-linear-to-r lg:from-background/95 lg:via-background/70 lg:to-background/10" />
          <div className="relative p-6 sm:p-10">
            <Link
              href="/work"
              transitionTypes={["nav-back"]}
              data-morph
              className="editorial-underline inline-flex items-center gap-2 text-sm font-medium"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" /> All Work
            </Link>
          </div>
          <div className="relative grid items-end gap-8 p-6 pt-0 sm:p-10 sm:pt-0 lg:grid-cols-12">
            <div className="lg:order-1 lg:col-span-5">
              <RiseText text={project.name} delay={80} className="heading-h1" />
              <p className="rise mt-4 max-w-md text-lead text-foreground/85" style={{ "--d": "320ms" } as React.CSSProperties}>
                {project.summary}
              </p>
            </div>
            <div aria-hidden="true" className="-order-1 lg:order-2 lg:col-span-7">
              <Tilt x={6} y={-16} className={project.category === "Mobile" ? "rise mx-auto w-44 sm:w-52 lg:w-60" : "rise mx-auto w-full max-w-md lg:max-w-none"}>
                <Screen />
              </Tilt>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
