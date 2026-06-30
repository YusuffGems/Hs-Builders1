"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/types";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group relative block aspect-[4/5] overflow-hidden rounded-2xl"
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary-950/90 via-secondary-950/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <span className="mb-2 inline-block rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-white">
            {project.category}
          </span>
          <h3 className="font-heading text-xl font-bold text-white">{project.title}</h3>
          <p className="mt-1 text-sm text-secondary-200">{project.location}</p>
        </div>
        <div className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5 text-secondary-900" />
        </div>
      </Link>
    </motion.div>
  );
}
