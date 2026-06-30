import { blogPosts } from "@/data/blog";
import { Container } from "@/components/common/container";
import { BlogCard } from "@/components/blog/blog-card";
import { CtaSection } from "@/components/common/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog",
  description:
    "Insights on construction, interior design, renovation budgeting, and architecture trends from the HS Builders & Interior team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <section className="bg-secondary-950 py-20 text-center">
        <Container>
          <span className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
            Insights
          </span>
          <h1 className="mx-auto max-w-3xl font-heading text-4xl font-extrabold text-white sm:text-5xl">
            From Our Blog
          </h1>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
