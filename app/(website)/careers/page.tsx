import Link from "next/link";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";
import { jobOpenings } from "@/data/careers";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Careers",
  description:
    "Join the HS Builders & Interior team. Explore open roles in construction, design, and operations in Chennai.",
  path: "/careers",
});

const perks = [
  "Competitive compensation",
  "Health insurance coverage",
  "On-the-job training & certifications",
  "Clear growth pathways",
  "Collaborative, design-driven culture",
  "Performance-based bonuses",
];

export default function CareersPage() {
  return (
    <>
      <section className="bg-secondary-950 py-20 text-center">
        <Container>
          <span className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
            Careers
          </span>
          <h1 className="mx-auto max-w-3xl font-heading text-4xl font-extrabold text-white sm:text-5xl">
            Build Your Career With Us
          </h1>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container>
          <SectionHeading eyebrow="Why Join Us" title="A Team That Builds Together" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((perk) => (
              <div
                key={perk}
                className="rounded-xl border border-secondary-200 bg-secondary-50 px-5 py-4 text-sm font-medium text-secondary-700 dark:border-secondary-800 dark:bg-secondary-900 dark:text-secondary-200"
              >
                {perk}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-secondary-50 dark:bg-secondary-900/40">
        <Container>
          <SectionHeading eyebrow="Open Roles" title="Current Openings" />
          <div className="mt-10 space-y-4">
            {jobOpenings.map((job) => (
              <Link
                key={job.slug}
                href={`/careers/${job.slug}`}
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-secondary-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-secondary-800 dark:bg-secondary-900 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-secondary-900 dark:text-white">
                    {job.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-secondary-500 dark:text-secondary-400">
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-4 w-4" /> {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" /> {job.type}
                    </span>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400">
                  View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
