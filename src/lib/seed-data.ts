/**
 * Bundled demo data used when Supabase is not yet configured.
 * Keeps the public site fully functional for previews and local builds.
 * Mirrors `supabase/seed.sql`.
 */
import type {
  EventRow,
  GalleryImage,
  NewsRow,
  Teacher,
} from "@/lib/database.types";

const now = new Date().toISOString();

export const SEED_TEACHERS: Teacher[] = [
  {
    id: "t1",
    name: "Dr. Anjali Sharma",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    qualification: "Ph.D. in Education, M.A. English",
    experience: "18 years",
    subject: "English & Literature",
    bio: "Head of the languages department with a passion for nurturing confident communicators.",
    display_order: 1,
    created_at: now,
  },
  {
    id: "t2",
    name: "Mr. Rajesh Verma",
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
    qualification: "M.Sc. Mathematics, B.Ed.",
    experience: "15 years",
    subject: "Mathematics",
    bio: "Believes every child can love maths with the right guidance.",
    display_order: 2,
    created_at: now,
  },
  {
    id: "t3",
    name: "Mrs. Priya Das",
    photo:
      "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=400",
    qualification: "M.Sc. Physics, B.Ed.",
    experience: "12 years",
    subject: "Physics",
    bio: "Makes science come alive through hands-on experiments.",
    display_order: 3,
    created_at: now,
  },
  {
    id: "t4",
    name: "Mr. Sourav Ghosh",
    photo:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400",
    qualification: "M.A. History, B.Ed.",
    experience: "10 years",
    subject: "Social Studies",
    bio: "Connects history to the world students live in today.",
    display_order: 4,
    created_at: now,
  },
  {
    id: "t5",
    name: "Ms. Neha Roy",
    photo:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400",
    qualification: "M.Sc. Computer Science",
    experience: "8 years",
    subject: "Computer Science",
    bio: "Coding mentor preparing students for a digital future.",
    display_order: 5,
    created_at: now,
  },
  {
    id: "t6",
    name: "Mrs. Kavita Singh",
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    qualification: "M.A. Fine Arts",
    experience: "14 years",
    subject: "Arts & Crafts",
    bio: "Encourages creativity and self-expression in every learner.",
    display_order: 6,
    created_at: now,
  },
];

export const SEED_EVENTS: EventRow[] = [
  {
    id: "e1",
    title: "Annual Sports Day 2026",
    slug: "annual-sports-day-2026",
    description:
      "A celebration of athleticism, teamwork and school spirit with track events, team games and prize distribution.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
    location: "School Playground",
    event_date: "2026-08-15",
    created_at: now,
  },
  {
    id: "e2",
    title: "Science & Innovation Fair",
    slug: "science-innovation-fair",
    description:
      "Students showcase working models, robotics projects and experiments across all grades.",
    image:
      "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=800",
    location: "Main Auditorium",
    event_date: "2026-09-05",
    created_at: now,
  },
  {
    id: "e3",
    title: "Annual Cultural Fest — Spandan",
    slug: "annual-cultural-fest-spandan",
    description:
      "An evening of music, dance, drama and art celebrating our diverse student talent.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800",
    location: "Open Air Theatre",
    event_date: "2026-12-20",
    created_at: now,
  },
  {
    id: "e4",
    title: "Independence Day Celebration",
    slug: "independence-day-celebration",
    description:
      "Flag hoisting, patriotic performances and a march past by our scouts and guides.",
    image:
      "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800",
    location: "School Grounds",
    event_date: "2025-08-15",
    created_at: now,
  },
];

export const SEED_NEWS: NewsRow[] = [
  {
    id: "n1",
    title: "SPA Students Shine in State Mathematics Olympiad",
    slug: "spa-students-shine-state-maths-olympiad",
    content:
      "We are proud to announce that five students from South Point Academy secured top ranks in the State Mathematics Olympiad 2026. Their dedication and the guidance of our faculty made this achievement possible. The school congratulates the winners and their families.",
    excerpt:
      "Five students secured top ranks in the State Mathematics Olympiad 2026.",
    featured_image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
    is_notice: false,
    created_at: now,
  },
  {
    id: "n2",
    title: "New Smart Classrooms Inaugurated",
    slug: "new-smart-classrooms-inaugurated",
    content:
      "South Point Academy has upgraded 20 classrooms with interactive smart boards, high-speed internet and modern audio-visual systems to enhance the learning experience for all students.",
    excerpt:
      "Twenty classrooms upgraded with interactive smart boards and AV systems.",
    featured_image:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800",
    is_notice: false,
    created_at: now,
  },
  {
    id: "n3",
    title: "Admissions Open for Academic Session 2026-27",
    slug: "admissions-open-2026-27",
    content:
      "Admissions for the 2026-27 academic session are now open for Nursery to Class 11. Parents are requested to complete the online admission form and submit the required documents. Limited seats available.",
    excerpt: "Admissions for 2026-27 are now open for Nursery to Class 11.",
    featured_image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
    is_notice: true,
    created_at: now,
  },
  {
    id: "n4",
    title: "Half-Yearly Examination Schedule Released",
    slug: "half-yearly-exam-schedule",
    content:
      "The half-yearly examination schedule for all classes has been published on the notice board and shared with parents via the school app. Please review the timetable carefully.",
    excerpt: "Half-yearly examination timetable is now available.",
    featured_image:
      "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800",
    is_notice: true,
    created_at: now,
  },
];

export const SEED_GALLERY: GalleryImage[] = [
  {
    id: "g1",
    title: "Modern Campus Building",
    image_url:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=800",
    category: "Campus",
    created_at: now,
  },
  {
    id: "g2",
    title: "Well-stocked Library",
    image_url:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800",
    category: "Campus",
    created_at: now,
  },
  {
    id: "g3",
    title: "Annual Day Performance",
    image_url:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
    category: "Cultural",
    created_at: now,
  },
  {
    id: "g4",
    title: "Inter-house Football Match",
    image_url:
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800",
    category: "Sports",
    created_at: now,
  },
  {
    id: "g5",
    title: "Science Laboratory",
    image_url:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800",
    category: "Classroom",
    created_at: now,
  },
  {
    id: "g6",
    title: "Award Ceremony",
    image_url:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800",
    category: "Achievements",
    created_at: now,
  },
  {
    id: "g7",
    title: "Art & Craft Exhibition",
    image_url:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800",
    category: "Cultural",
    created_at: now,
  },
  {
    id: "g8",
    title: "Athletics Meet",
    image_url:
      "https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=800",
    category: "Sports",
    created_at: now,
  },
];
