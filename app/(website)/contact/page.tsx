import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/common/container";
import { ContactForm } from "@/components/forms/contact-form";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { faqs } from "@/data/gallery";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with HS Builders & Interior for a free consultation on your construction or interior design project in Tirunelveli.",
  path: "/contact",
});

const contactDetails = [
  { icon: Phone, label: "Call Us", value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
  { icon: Mail, label: "Email Us", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: MapPin, label: "Visit Us", value: siteConfig.address, href: "#" },
  { icon: Clock, label: "Working Hours", value: "Mon - Sat: 9:00 AM - 6:30 PM", href: "#" },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-secondary-950 py-20 text-center">
        <Container>
          <span className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
            Get In Touch
          </span>
          <h1 className="mx-auto max-w-3xl font-heading text-4xl font-extrabold text-white sm:text-5xl">
            Let&apos;s Discuss Your Project
          </h1>
        </Container>
      </section>

      <section className="section-padding bg-white dark:bg-secondary-950">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl border border-secondary-200 bg-secondary-50 p-6 dark:border-secondary-800 dark:bg-secondary-900 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-secondary-900 dark:text-white">
              Send Us a Message
            </h2>
            <p className="mt-2 mb-6 text-sm text-secondary-600 dark:text-secondary-300">
              Fill out the form and our team will respond within 48 hours.
            </p>
            <ContactForm />
          </div>

          <div className="space-y-6">
            {contactDetails.map((d) => (
              <div key={d.label} className="flex gap-4 rounded-2xl border border-secondary-200 p-5 dark:border-secondary-800">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                  <d.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary-500 dark:text-secondary-400">
                    {d.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-secondary-900 dark:text-white">
                    {d.value}
                  </p>
                </div>
              </div>
            ))}
            <div className="overflow-hidden rounded-2xl border border-secondary-200 dark:border-secondary-800">
              <iframe
                title="HS Builders Office Location"
                src="https://www.google.com/maps?q=Palayamkottai+Tirunelveli&output=embed"
                width="100%"
                height="240"
                loading="lazy"
                className="border-0"
              />
            </div>
          </div>
        </Container>
      </section>

      <FaqAccordion items={faqs} />
    </>
  );
}
