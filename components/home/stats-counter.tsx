"use client";

import { Container } from "@/components/common/container";
import { useAnimatedCounter } from "@/hooks/use-animated-counter";
import { siteConfig } from "@/constants/site";

const stats = [
  { label: "Projects Completed", value: siteConfig.projectsCompleted, suffix: "+" },
  { label: "Years of Experience", value: siteConfig.yearsExperience, suffix: "+" },
  { label: "Happy Clients", value: siteConfig.happyClients, suffix: "+" },
  { label: "Team Members", value: siteConfig.teamMembers, suffix: "+" },
];

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, value: animated } = useAnimatedCounter(value);
  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-4xl font-extrabold text-white sm:text-5xl">
        {animated}
        {suffix}
      </div>
      <p className="mt-2 text-sm text-secondary-300">{label}</p>
    </div>
  );
}

export function StatsCounter() {
  return (
    <section className="bg-secondary-900">
      <Container className="grid grid-cols-2 gap-8 py-16 md:grid-cols-4">
        {stats.map((stat) => (
          <Counter key={stat.label} {...stat} />
        ))}
      </Container>
    </section>
  );
}
