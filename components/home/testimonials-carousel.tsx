"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";

export function TestimonialsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="section-padding bg-white dark:bg-secondary-950">
      <Container>
        <SectionHeading
          eyebrow="Client Stories"
          title="What Our Clients Say"
          description="Real feedback from homeowners and businesses we've had the privilege to build for."
        />

        <div className="relative mt-14">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((t) => (
                <div key={t.id} className="min-w-0 flex-[0_0_100%] px-4 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                  <div className="flex h-full flex-col rounded-2xl border border-secondary-100 bg-secondary-50 p-8 dark:border-secondary-800 dark:bg-secondary-900">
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
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={scrollPrev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary-200 text-secondary-700 hover:bg-secondary-100 dark:border-secondary-700 dark:text-white dark:hover:bg-secondary-800"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 w-2 rounded-full transition-all ${
                    i === selectedIndex ? "w-6 bg-primary-600" : "bg-secondary-300 dark:bg-secondary-700"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={scrollNext}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary-200 text-secondary-700 hover:bg-secondary-100 dark:border-secondary-700 dark:text-white dark:hover:bg-secondary-800"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
