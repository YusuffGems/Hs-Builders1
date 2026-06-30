import Image from "next/image";
import { Award, Target, Eye, Users } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { StatsCounter } from "@/components/home/stats-counter";
import { CtaSection } from "@/components/common/cta-section";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about HS Builders & Interior — 16+ years delivering premium construction and interior design across Chennai, built on craftsmanship, transparency, and trust.",
  path: "/about",
});

const values = [
  { icon: Award, title: "Quality First", description: "Every material, every joint, every finish meets rigorous quality standards." },
  { icon: Target, title: "On-Time Delivery", description: "We plan meticulously so your project stays on schedule and on budget." },
  { icon: Eye, title: "Full Transparency", description: "Clear contracts, honest pricing, and constant communication throughout." },
  { icon: Users, title: "Client Partnership", description: "We treat every project as a collaboration, not just a contract." },
];

const team = [
  { name: "Harish Sundaram", role: "Founder & Managing Director", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
  { name: "Meena Krishnan", role: "Head of Interior Design", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
  { name: "Suresh Babu", role: "Chief Structural Engineer", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { name: "Divya Raghavan", role: "Head of Operations", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: siteConfig.url },
              { name: "About", url: `${siteConfig.url}/about` },
            ])
          ),
        }}
      />

      <section className="bg-secondary-950 py-20 text-center">
        <Container>
          <span className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
            About HS Builders
          </span>
          <h1 className="mx-auto max-w-3xl font-heading text-4xl font-extrabold text-white sm:text-5xl">
            Crafting Spaces with Purpose Since {siteConfig.founded}
          </h1>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&q=80"
              alt="HS Builders team at a construction site"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="A Legacy Built on Craftsmanship and Trust"
            />
            <p className="mt-6 text-secondary-600 dark:text-secondary-300">
              Founded in {siteConfig.founded}, HS Builders & Interior began as a small
              residential contracting team in Chennai with one principle: build it right,
              the first time. Over {siteConfig.yearsExperience}+ years, that principle has
              guided us through {siteConfig.projectsCompleted}+ projects — from intimate
              family homes to large-scale commercial developments.
            </p>
            <p className="mt-4 text-secondary-600 dark:text-secondary-300">
              Today, our in-house team of architects, structural engineers, interior
              designers, and project managers work under one roof, ensuring every project
              benefits from integrated expertise rather than fragmented handoffs.
            </p>
          </div>
        </Container>
      </section>

      <StatsCounter />

      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/40">
        <Container>
          <SectionHeading eyebrow="Our Values" title="What Drives Every Project" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-secondary-200 bg-white p-6 text-center dark:border-secondary-800 dark:bg-secondary-900"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-secondary-900 dark:text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-secondary-600 dark:text-secondary-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container>
          <SectionHeading eyebrow="Leadership" title="Meet the Team" />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative mx-auto aspect-square w-full max-w-[220px] overflow-hidden rounded-2xl">
                  <Image src={member.image} alt={member.name} fill className="object-cover" sizes="220px" />
                </div>
                <h3 className="mt-4 font-heading text-base font-bold text-secondary-900 dark:text-white">
                  {member.name}
                </h3>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">{member.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
