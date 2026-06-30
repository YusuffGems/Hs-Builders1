import Link from "next/link";
import { projects } from "@/data/projects";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";

export function ProjectsPreview() {
  return (
    <section className="section-padding bg-secondary-50 dark:bg-secondary-900/40">
      <Container>
        <SectionHeading
          eyebrow="Our Portfolio"
          title="Featured Projects"
          description="A glimpse into the homes, offices, and spaces we've brought to life across Chennai."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/projects">
            <Button variant="outline" size="lg">View All Projects</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
