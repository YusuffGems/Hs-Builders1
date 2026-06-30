"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, ChevronDown, Phone, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { navLinks, siteConfig } from "@/constants/site";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";
import { LanguageSwitcher } from "./language-switcher";
import { useLanguage } from "@/lib/i18n/language-provider";
import { cn } from "@/lib/utils";

const navKeyMap: Record<string, string> = {
  "/": "nav_home",
  "/about": "nav_about",
  "/services": "nav_services",
  "/projects": "nav_projects",
  "/gallery": "nav_gallery",
  "/testimonials": "nav_testimonials",
  "/blog": "nav_blog",
  "/careers": "nav_careers",
  "/contact": "nav_contact",
};

const socialIcons = [
  { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top utility bar — phone + socials, hides on scroll */}
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-40 hidden border-b border-white/10 bg-secondary-950 text-secondary-300 transition-all duration-300 lg:block",
          scrolled ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        )}
      >
        <div className="container-custom flex h-9 items-center justify-between text-xs">
          <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 hover:text-white">
            <Phone className="h-3.5 w-3.5 text-primary-500" />
            {siteConfig.phone}
          </a>
          <div className="flex items-center gap-3">
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-secondary-400 transition-colors hover:text-white"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <header
        className={cn(
          "fixed inset-x-0 z-40 transition-all duration-300",
          scrolled
            ? "top-0 glass bg-white/80 py-3 shadow-sm dark:bg-secondary-950/80"
            : "top-0 bg-transparent py-5 lg:top-9"
        )}
      >
        <div className="container-custom flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-heading text-xl font-extrabold tracking-tight text-secondary-900 dark:text-white">
              HS<span className="text-primary-600">Builders</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setMegaOpen(link.label)}
                onMouseLeave={() => link.children && setMegaOpen(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-secondary-700 transition-colors hover:bg-secondary-100 hover:text-secondary-900 dark:text-secondary-200 dark:hover:bg-secondary-800 dark:hover:text-white"
                >
                  {t(navKeyMap[link.href] ?? link.label)}
                  {link.children && <ChevronDown className="h-3.5 w-3.5" />}
                </Link>
                <AnimatePresence>
                  {link.children && megaOpen === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                    >
                      <div className="grid gap-1 rounded-2xl border border-secondary-100 bg-white p-3 shadow-xl dark:border-secondary-800 dark:bg-secondary-900">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="rounded-xl px-4 py-3 text-sm font-medium text-secondary-700 transition-colors hover:bg-primary-50 hover:text-primary-700 dark:text-secondary-200 dark:hover:bg-secondary-800"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher />
            <ThemeToggle />
            <Link href="/contact">
              <Button size="md">{t("cta_quote")}</Button>
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-full p-2 text-secondary-900 hover:bg-secondary-100 dark:text-white dark:hover:bg-secondary-800"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
