import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SCHOOL } from "@/lib/constants";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: `Get in touch with South Point Academy, ${SCHOOL.address.full}. Phone, email, address and enquiry form.`,
  path: "/contact",
});

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  SCHOOL.geo.mapEmbedQuery
)}&output=embed`;

const info = [
  {
    icon: MapPin,
    label: "Address",
    value: SCHOOL.address.full,
    href: `https://www.google.com/maps?q=${encodeURIComponent(SCHOOL.geo.mapEmbedQuery)}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: SCHOOL.contact.phone,
    href: `tel:${SCHOOL.contact.phoneRaw}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: SCHOOL.contact.email,
    href: `mailto:${SCHOOL.contact.email}`,
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Mon – Sat · 8:00 AM – 4:00 PM",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        description="We'd love to hear from you. Reach out with your questions and our team will be happy to help."
        breadcrumb={[{ label: "Contact" }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container grid gap-10 lg:grid-cols-2">
          {/* Info + map */}
          <div className="space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Get in touch"
              title="Visit or call us"
              className="mx-0"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {info.map((item) => (
                <Reveal key={item.label}>
                  <Card className="h-full p-5">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-secondary"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {item.value}
                      </p>
                    )}
                  </Card>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="overflow-hidden rounded-2xl border shadow-sm">
                <iframe
                  title="School location map"
                  src={mapSrc}
                  width="100%"
                  height="320"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full"
                />
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <Card className="p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold">
                Send us a message
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Fill in the form and we&apos;ll respond as soon as possible.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  );
}
