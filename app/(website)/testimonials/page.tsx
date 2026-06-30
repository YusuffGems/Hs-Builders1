import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/common/container";
import { CtaSection } from "@/components/common/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Testimonials",
  description:
    "Read what HS Builders & Interior's clients say about their construction and interior design experience.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <section className="bg-secondary-950 py-20 text-center">
        <Container>
          <span className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
            Client Stories
          </span>
          <h1 className="mx-auto max-w-3xl font-heading text-4xl font-extrabold text-white sm:text-5xl">
            Trusted by Homeowners & Businesses
          </h1>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="flex flex-col rounded-2xl border border-secondary-100 bg-secondary-50 p-8 dark:border-secondary-800 dark:bg-secondary-900"
              >
                <Quote className="h-8 w-8 text-primary-300" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary-700 dark:text-secondary-300">
                  {t.content}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="relative h-11 w-11 overflow-hidden rounded-full">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="44px" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-secondary-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-secondary-500 dark:text-secondary-400">
                      {t.role}{t.company ? `, ${t.company}` : ""}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < t.rating ? "fill-primary-500 text-primary-500" : "text-secondary-300"}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
