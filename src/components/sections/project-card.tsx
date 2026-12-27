"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.22 }}>
      <Card className="group h-full overflow-hidden">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <Image
            src={project.image}
            alt={`${project.name} placeholder visual`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <Badge className="absolute top-4 left-4 bg-ocean/80 text-foam backdrop-blur-sm">
            {project.category}
          </Badge>
        </div>
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-heading text-xl font-bold">{project.name}</h3>
            <Link
              href={`/work/${project.slug}`}
              aria-label={`Read case study for ${project.name}`}
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-transform hover:translate-x-0.5 hover:-translate-y-0.5"
            >
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[11px]">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
