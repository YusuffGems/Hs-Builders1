import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="bg-secondary-950">
      <Container className="flex flex-col items-center gap-6 py-20 text-center">
        <h2 className="max-w-2xl font-heading text-3xl font-bold text-white sm:text-4xl">
          Ready to Start Building Your Vision?
        </h2>
        <p className="max-w-xl text-secondary-300">
          Tell us about your project and get a detailed, no-obligation quote from our team within 48 hours.
        </p>
        <Link href="/contact">
          <Button size="lg">
            Request a Free Consultation <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </Container>
    </section>
  );
}
