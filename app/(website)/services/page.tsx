import { services } from "@/data/services";
import { faqs } from "@/data/gallery";
import { Container } from "@/components/common/container";
import { ServiceCard } from "@/components/services/service-card";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { CtaSection } from "@/components/common/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Services",
  description:
    "Explore HS Builders & Interior's full range of services — residential and commercial construction, interior design, renovation, architecture, and turnkey projects.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-secondary-950 py-20 text-center">
        <Container>
          <span className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
            Our Services
          </span>
          <h1 className="mx-auto max-w-3xl font-heading text-4xl font-extrabold text-white sm:text-5xl">
            Building & Design Services Tailored to You
          </h1>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <FaqAccordion items={faqs} />
      <CtaSection />
    </>
  );
}
