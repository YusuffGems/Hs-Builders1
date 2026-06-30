import { galleryImages } from "@/data/gallery";
import { Container } from "@/components/common/container";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { CtaSection } from "@/components/common/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gallery",
  description:
    "Explore photos of HS Builders & Interior's residential, commercial, interior, and renovation work across Chennai.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="bg-secondary-950 py-20 text-center">
        <Container>
          <span className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
            Visual Gallery
          </span>
          <h1 className="mx-auto max-w-3xl font-heading text-4xl font-extrabold text-white sm:text-5xl">
            A Closer Look at Our Craft
          </h1>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container>
          <GalleryGrid images={galleryImages} />
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
