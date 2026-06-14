/**
 * Static, editorial content for the public site. Centralised here so the
 * school can update copy without touching component code.
 */
import {
  Award,
  BookOpen,
  Bus,
  FlaskConical,
  Heart,
  Laptop,
  Library,
  Lightbulb,
  Microscope,
  MonitorPlay,
  Music,
  Palette,
  ShieldCheck,
  Sparkles,
  Target,
  Trees,
  Trophy,
  Users,
  Volleyball,
} from "lucide-react";

export const WHY_CHOOSE_US = [
  {
    icon: BookOpen,
    title: "Academic Excellence",
    description:
      "A rigorous, future-ready curriculum delivered by experienced educators with consistently strong board results.",
  },
  {
    icon: Lightbulb,
    title: "Modern Learning",
    description:
      "Smart classrooms, project-based learning and technology integrated into everyday teaching.",
  },
  {
    icon: Trophy,
    title: "Sports & Athletics",
    description:
      "Professional coaching across multiple sports with state and national level achievements.",
  },
  {
    icon: Palette,
    title: "Arts & Culture",
    description:
      "Music, dance, theatre and fine arts that nurture creativity and confidence.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Environment",
    description:
      "CCTV-monitored, secure campus with trained staff and GPS-enabled transport.",
  },
  {
    icon: Heart,
    title: "Holistic Development",
    description:
      "Value education, life skills and well-being programmes for every child.",
  },
] as const;

export const FACILITIES = [
  {
    icon: MonitorPlay,
    title: "Smart Classrooms",
    description:
      "Interactive digital boards, audio-visual aids and high-speed connectivity in every room.",
  },
  {
    icon: Library,
    title: "Library & Resource Centre",
    description:
      "Over 10,000 books, journals and a digital catalogue with quiet reading zones.",
  },
  {
    icon: FlaskConical,
    title: "Science Laboratories",
    description:
      "Fully-equipped Physics, Chemistry and Biology labs for hands-on experimentation.",
  },
  {
    icon: Laptop,
    title: "Computer Lab",
    description:
      "Modern computers, coding curriculum and supervised internet access for digital literacy.",
  },
  {
    icon: Volleyball,
    title: "Sports Facilities",
    description:
      "Indoor and outdoor courts, athletics track and professional coaching staff.",
  },
  {
    icon: Bus,
    title: "Transportation",
    description:
      "GPS-tracked buses with trained attendants covering all major routes in Siliguri.",
  },
  {
    icon: Trees,
    title: "Playground",
    description:
      "Spacious, green play areas designed for safe outdoor activity and recreation.",
  },
  {
    icon: Microscope,
    title: "Innovation & Robotics",
    description:
      "STEM and robotics lab where students build, code and explore real-world projects.",
  },
] as const;

export const ACADEMIC_LEVELS = [
  {
    id: "nursery",
    name: "Nursery & Pre-Primary",
    grades: "Nursery · LKG · UKG",
    tagline: "Joyful beginnings through play and discovery",
    curriculum:
      "An activity-based, play-led curriculum that builds foundational literacy, numeracy and social skills in a warm, nurturing environment.",
    subjects: ["English", "Numbers", "Environmental Awareness", "Rhymes & Stories", "Art & Craft"],
    approach:
      "Learning through play, sensory activities, storytelling and music to spark curiosity and confidence.",
    activities: ["Story time", "Free play", "Music & movement", "Show & tell", "Field trips"],
  },
  {
    id: "primary",
    name: "Primary School",
    grades: "Class 1 – 5",
    tagline: "Building strong academic foundations",
    curriculum:
      "A balanced curriculum focused on core literacy and numeracy, scientific temper and creative expression, aligned with national standards.",
    subjects: ["English", "Mathematics", "EVS", "Hindi", "Computer Science", "Art", "Physical Education"],
    approach:
      "Concept-based learning with projects, group work and regular formative assessment to support every learner.",
    activities: ["Reading clubs", "Science projects", "Inter-house competitions", "Yoga", "Excursions"],
  },
  {
    id: "secondary",
    name: "Secondary School",
    grades: "Class 6 – 10",
    tagline: "Critical thinking and academic rigour",
    curriculum:
      "A comprehensive curriculum preparing students for board examinations with strong conceptual understanding and analytical skills.",
    subjects: ["English", "Mathematics", "Science", "Social Science", "Second Language", "Computer Applications"],
    approach:
      "Inquiry-driven teaching, laboratory work, debates and regular assessments that develop independent thinkers.",
    activities: ["Olympiads", "Debate & MUN", "Robotics", "Sports leagues", "Community service"],
  },
  {
    id: "higher-secondary",
    name: "Higher Secondary",
    grades: "Class 11 – 12",
    tagline: "Specialised streams for future careers",
    curriculum:
      "Specialised streams in Science, Commerce and Humanities with expert faculty and career counselling for higher education.",
    subjects: ["Science (PCM/PCB)", "Commerce", "Humanities", "Computer Science", "Economics"],
    approach:
      "Stream-focused, exam-oriented teaching combined with career guidance, mentorship and competitive exam preparation.",
    activities: ["Career counselling", "Internships", "Seminars", "Leadership programmes", "University prep"],
  },
] as const;

export const CORE_VALUES = [
  { icon: Award, title: "Excellence", description: "Striving for the highest standards in everything we do." },
  { icon: ShieldCheck, title: "Integrity", description: "Honesty, ethics and accountability at the core." },
  { icon: Users, title: "Respect", description: "Valuing diversity, empathy and inclusiveness." },
  { icon: Sparkles, title: "Innovation", description: "Embracing curiosity, creativity and new ideas." },
  { icon: Heart, title: "Compassion", description: "Caring for our community and the world around us." },
  { icon: Target, title: "Responsibility", description: "Nurturing accountable, contributing citizens." },
] as const;

export const ACHIEVEMENTS = [
  { value: "100%", label: "Board Pass Rate" },
  { value: "50+", label: "Awards & Honours" },
  { value: "30+", label: "Expert Faculty" },
  { value: "2000+", label: "Happy Students" },
] as const;

export const TESTIMONIALS = [
  {
    name: "Mrs. Sunita Agarwal",
    role: "Parent, Class 8",
    quote:
      "South Point Academy has transformed my daughter's confidence. The teachers are caring and the focus on overall development is wonderful.",
  },
  {
    name: "Rahul Pradhan",
    role: "Alumnus, Batch 2022",
    quote:
      "The foundation I received here helped me get into a top engineering college. The faculty truly go above and beyond.",
  },
  {
    name: "Mr. Bikash Thapa",
    role: "Parent, Class 3",
    quote:
      "Safe campus, modern classrooms and excellent communication. I'm reassured my son is in great hands every single day.",
  },
  {
    name: "Ananya Roy",
    role: "Student, Class 11",
    quote:
      "From robotics to debate, there's something for everyone. The teachers encourage us to dream big and work hard.",
  },
] as const;

export const PRINCIPAL = {
  name: "Mrs. Sangeeta Mukherjee",
  title: "Principal, South Point Academy",
  photo:
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600",
  message:
    "At South Point Academy, we believe every child is unique and full of potential. Our mission is to provide an environment where students are encouraged to think critically, act compassionately and lead with integrity. We combine academic rigour with values, sports and the arts so that our students grow into well-rounded, confident individuals ready to make a difference in the world. I warmly invite you to join our family and be part of a journey of discovery and excellence.",
} as const;

export const LEADERSHIP = [
  {
    name: "Mr. Debashish Sen",
    role: "Chairman",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
  },
  {
    name: "Mrs. Sangeeta Mukherjee",
    role: "Principal",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500",
  },
  {
    name: "Mr. Arindam Bose",
    role: "Vice Principal",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500",
  },
  {
    name: "Mrs. Rina Chettri",
    role: "Academic Coordinator",
    photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500",
  },
] as const;

export const ADMISSION_STEPS = [
  { step: 1, title: "Enquiry & Online Form", description: "Submit the online admission enquiry form with your details." },
  { step: 2, title: "Document Submission", description: "Provide the required documents for verification." },
  { step: 3, title: "Interaction / Assessment", description: "Attend a friendly interaction or age-appropriate assessment." },
  { step: 4, title: "Confirmation & Fee Payment", description: "Receive the offer, complete the fee payment and secure admission." },
] as const;

export const REQUIRED_DOCUMENTS = [
  "Birth certificate of the student",
  "Recent passport-size photographs (4 copies)",
  "Transfer Certificate (TC) from previous school, if applicable",
  "Previous year's report card / mark sheet",
  "Address proof of parent / guardian",
  "Aadhaar card copy of student and parents",
] as const;

export const FEE_STRUCTURE = [
  { level: "Nursery – UKG", admission: "₹ 8,000", monthly: "₹ 2,200", annual: "₹ 6,000" },
  { level: "Class 1 – 5", admission: "₹ 10,000", monthly: "₹ 2,800", annual: "₹ 7,500" },
  { level: "Class 6 – 8", admission: "₹ 12,000", monthly: "₹ 3,200", annual: "₹ 8,500" },
  { level: "Class 9 – 10", admission: "₹ 15,000", monthly: "₹ 3,800", annual: "₹ 10,000" },
  { level: "Class 11 – 12", admission: "₹ 18,000", monthly: "₹ 4,500", annual: "₹ 12,000" },
] as const;

export const ELIGIBILITY = [
  { level: "Nursery", age: "3+ years as on 31st March" },
  { level: "LKG", age: "4+ years as on 31st March" },
  { level: "UKG", age: "5+ years as on 31st March" },
  { level: "Class 1", age: "6+ years as on 31st March" },
  { level: "Class 2 onwards", age: "Age-appropriate with valid Transfer Certificate" },
] as const;

export const HERO_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600",
    title: "Nurturing Excellence, Building Character",
    subtitle:
      "A premier institution shaping confident, compassionate and capable young minds in Siliguri.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600",
    title: "Where Curiosity Meets Opportunity",
    subtitle:
      "Modern classrooms, expert faculty and a curriculum designed for the future.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=1600",
    title: "Learning Beyond the Classroom",
    subtitle:
      "Sports, arts and innovation that help every student discover their potential.",
  },
] as const;

export const MUSIC_PLACEHOLDER = Music; // re-exported icon for convenience
