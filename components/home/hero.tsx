"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Building2, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { FloatingBlobs } from "@/components/animations/floating-blobs";
import { Tilt3DCard } from "@/components/animations/tilt-3d-card";
import { useLanguage } from "@/lib/i18n/language-provider";
import { siteConfig } from "@/constants/site";

const floatingCards = [
  { icon: Building2, label: "Projects Delivered", value: `${siteConfig.projectsCompleted}+`, className: "top-10 right-0" },
  { icon: Award, label: "Years of Trust", value: `${siteConfig.yearsExperience}+`, className: "top-1/2 -right-6" },
  { icon: Users, label: "Happy Clients", value: `${siteConfig.happyClients}+`, className: "bottom-6 right-16" },
];

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-secondary-950">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
          alt="HS Builders construction site"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary-950 via-secondary-950/70 to-secondary-950/30" />
      </div>

      <FloatingBlobs />

      <Container className="relative grid min-h-[88vh] grid-cols-1 items-center gap-12 py-24 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col items-start">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white"
          >
            {t("hero_badge")}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-3xl font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            {t("hero_title_1")} <span className="text-gradient">{t("hero_title_2")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-secondary-200"
          >
            {t("hero_desc")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link href="/contact">
              <Button size="lg">
                {t("hero_cta_primary")} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-secondary-900">
                <PlayCircle className="h-4 w-4" /> {t("hero_cta_secondary")}
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* 3D floating stat cluster — desktop only */}
        <div className="relative hidden h-[420px] lg:block">
          <Tilt3DCard className="absolute inset-0">
            <div className="relative h-[420px] w-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
                style={{ transform: "translateZ(40px)" }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                  alt="Featured HS Builders project"
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              </motion.div>

              {floatingCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: [0, -10, 0] }}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.5 + i * 0.15 },
                    y: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" },
                  }}
                  style={{ transform: "translateZ(80px)" }}
                  className={`glass absolute flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl ${card.className}`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-lg font-bold text-white">{card.value}</p>
                    <p className="text-xs text-secondary-200">{card.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Tilt3DCard>
        </div>
      </Container>
    </section>
  );
}
