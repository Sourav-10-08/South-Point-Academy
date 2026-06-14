import Link from "next/link";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import { NAV_LINKS, SCHOOL } from "@/lib/constants";
import { Logo } from "@/components/logo";
import { NewsletterForm } from "@/components/newsletter-form";

const socials = [
  { icon: Facebook, href: SCHOOL.social.facebook, label: "Facebook" },
  { icon: Instagram, href: SCHOOL.social.instagram, label: "Instagram" },
  { icon: Youtube, href: SCHOOL.social.youtube, label: "YouTube" },
  { icon: Twitter, href: SCHOOL.social.twitter, label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* About */}
        <div className="space-y-4">
          <Logo invert />
          <p className="text-sm leading-relaxed text-white/70">
            {SCHOOL.description}
          </p>
          <div className="flex gap-3 pt-1">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 font-heading text-base font-semibold">
            Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-2 text-sm text-white/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-heading text-base font-semibold">
            Get in Touch
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{SCHOOL.address.full}</span>
            </li>
            <li>
              <a
                href={`tel:${SCHOOL.contact.phoneRaw}`}
                className="flex gap-2.5 hover:text-accent"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {SCHOOL.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SCHOOL.contact.email}`}
                className="flex gap-2.5 hover:text-accent"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {SCHOOL.contact.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-4 font-heading text-base font-semibold">
            Newsletter
          </h3>
          <p className="mb-3 text-sm text-white/70">
            Subscribe for the latest school news, events and announcements.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SCHOOL.name}. All rights reserved.
          </p>
          <p>
            Designed &amp; built with care · {SCHOOL.address.city},{" "}
            {SCHOOL.address.state}
          </p>
        </div>
      </div>
    </footer>
  );
}
