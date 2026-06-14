import type { Metadata } from "next";
import { SCHOOL, SITE_URL } from "@/lib/constants";

interface PageSeo {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
}

/** Build consistent, SEO-friendly metadata for any page. */
export function buildMetadata({
  title,
  description = SCHOOL.description,
  path = "/",
  image = "/opengraph-image",
  type = "website",
}: PageSeo = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${SCHOOL.name}`
    : `${SCHOOL.name} | ${SCHOOL.tagline}`;
  const url = `${SITE_URL}${path}`;
  const ogImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SCHOOL.name,
      locale: "en_IN",
      type,
      images: [{ url: ogImage, width: 1200, height: 630, alt: SCHOOL.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

/** JSON-LD structured data describing the school (schema.org/School). */
export function schoolJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "School",
    name: SCHOOL.name,
    description: SCHOOL.description,
    url: SITE_URL,
    telephone: SCHOOL.contact.phone,
    email: SCHOOL.contact.email,
    foundingDate: String(SCHOOL.foundingYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: SCHOOL.address.line1,
      addressLocality: SCHOOL.address.city,
      addressRegion: SCHOOL.address.state,
      postalCode: SCHOOL.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SCHOOL.geo.latitude,
      longitude: SCHOOL.geo.longitude,
    },
    sameAs: [
      SCHOOL.social.facebook,
      SCHOOL.social.instagram,
      SCHOOL.social.youtube,
      SCHOOL.social.twitter,
    ],
  };
}
