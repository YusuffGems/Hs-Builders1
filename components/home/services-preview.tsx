import Link from "next/link";
import { services } from "@/data/services";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { ServiceCard } from "@/components/services/service-card";
import { Button } from "@/components/ui/button";

export function ServicesPreview() {
  return (
    <section className="section-padding bg-white dark:bg-secondary-950">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Comprehensive Building & Design Services"
          description="From the first sketch to the final coat of paint, we manage every stage of your project with precision and care."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/services">
            <Button variant="outline" size="lg">View All Services</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
