import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Youtube, MapPin, Mail, Phone } from "lucide-react";
import { siteConfig, footerLinks } from "@/constants/site";
import { Container } from "@/components/common/container";

const socialIcons = [
  { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: siteConfig.social.twitter, label: "Twitter" },
  { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="border-t border-secondary-100 bg-secondary-950 text-secondary-300">
      <Container className="grid gap-12 py-16 lg:grid-cols-[2fr_1fr_1fr_1.2fr]">
        <div>
          <span className="font-heading text-xl font-extrabold tracking-tight text-white">
            HS<span className="text-primary-500">Builders</span>
          </span>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-secondary-400">
            {siteConfig.description}
          </p>
          <div className="mt-6 flex gap-3">
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-secondary-800 text-secondary-300 transition-colors hover:bg-primary-600 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
          <ul className="space-y-3 text-sm">
            {footerLinks.company.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="space-y-3 text-sm">
            {footerLinks.services.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Get in Touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" />
              {siteConfig.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-primary-500" />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-white">{siteConfig.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-primary-500" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">{siteConfig.email}</a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-secondary-900">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-secondary-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {footerLinks.legal.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>
      <div className="border-t border-secondary-900 bg-secondary-950/60">
        <Container className="py-4 text-center text-xs text-secondary-500">
          Crafted &amp; Developed by{" "}
          <a
            href={siteConfig.developer.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary-500 transition-colors hover:text-primary-400"
          >
            {siteConfig.developer.name}
          </a>
        </Container>
      </div>
    </footer>
  );
}
