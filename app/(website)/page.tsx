import { Hero } from "@/components/home/hero";
import { StatsCounter } from "@/components/home/stats-counter";
import { ServicesPreview } from "@/components/home/services-preview";
import { ProjectsPreview } from "@/components/home/projects-preview";
import { TestimonialsCarousel } from "@/components/home/testimonials-carousel";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { CtaSection } from "@/components/common/cta-section";
import { buildMetadata } from "@/lib/seo";
import { faqs } from "@/data/gallery";
import { localBusinessSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Premium Construction & Interior Design in Chennai",
  description:
    "HS Builders & Interior delivers premium residential, commercial, and renovation construction along with bespoke interior design across Chennai. 480+ projects, 16+ years of experience.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
      />
      <Hero />
      <StatsCounter />
      <ServicesPreview />
      <ProjectsPreview />
      <TestimonialsCarousel />
      <FaqAccordion items={faqs.slice(0, 4)} />
      <CtaSection />
    </>
  );
}
