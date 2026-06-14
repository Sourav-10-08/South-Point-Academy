/**
 * Central place for school details, navigation and shared config.
 * Update these values to customise the site without touching components.
 */

export const SCHOOL = {
  name: "South Point Academy",
  shortName: "SPA",
  tagline: "Nurturing Excellence, Building Character",
  description:
    "South Point Academy is a prestigious educational institution located in Badrajote, Siliguri. We focus on academic excellence, holistic development, sports, arts, extracurricular activities and modern learning methodologies.",
  address: {
    line1: "Badrajote",
    city: "Siliguri",
    state: "West Bengal",
    country: "India",
    postalCode: "734011",
    full: "Badrajote, Siliguri, West Bengal, India",
  },
  contact: {
    phone: "+91 98000 00000",
    phoneRaw: "+919800000000",
    whatsapp: "919800000000",
    email: "info@southpointacademy.edu.in",
    admissionsEmail: "admissions@southpointacademy.edu.in",
  },
  // Approximate coordinates for Badrajote, Siliguri (update with exact values).
  geo: {
    latitude: 26.7271,
    longitude: 88.3953,
    mapEmbedQuery: "Badrajote, Siliguri, West Bengal",
  },
  social: {
    facebook: "https://facebook.com/southpointacademy",
    instagram: "https://instagram.com/southpointacademy",
    youtube: "https://youtube.com/@southpointacademy",
    twitter: "https://twitter.com/southpointacad",
  },
  foundingYear: 2004,
} as const;

/** Canonical site URL (overridden by NEXT_PUBLIC_SITE_URL in production). */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://southpointacademy.edu.in";

/** Primary public navigation. */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Faculty", href: "/faculty" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events", href: "/events" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
] as const;

/** Classes available for admission applications. */
export const CLASS_OPTIONS = [
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
] as const;

/** Gallery categories used across the public site and admin. */
export const GALLERY_CATEGORIES = [
  "Campus",
  "Events",
  "Sports",
  "Cultural",
  "Classroom",
  "Achievements",
] as const;

export const ADMISSION_STATUSES = ["Pending", "Approved", "Rejected"] as const;
export type AdmissionStatus = (typeof ADMISSION_STATUSES)[number];

export const ITEMS_PER_PAGE = 9;
