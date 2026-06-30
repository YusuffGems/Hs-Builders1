import { projects } from "@/data/projects";
import { Container } from "@/components/common/container";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { CtaSection } from "@/components/common/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Projects",
  description:
    "Browse HS Builders & Interior's portfolio of residential, commercial, interior, and renovation projects across Chennai.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-secondary-950 py-20 text-center">
        <Container>
          <span className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
            Our Portfolio
          </span>
          <h1 className="mx-auto max-w-3xl font-heading text-4xl font-extrabold text-white sm:text-5xl">
            Projects That Speak for Themselves
          </h1>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container>
          <ProjectsGrid projects={projects} />
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
