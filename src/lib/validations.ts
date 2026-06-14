import { z } from "zod";
import { ADMISSION_STATUSES, CLASS_OPTIONS } from "@/lib/constants";

const phoneRegex = /^[+]?[0-9\s-()]{7,18}$/;

// ----------------------------------------------------------- Admissions ----
export const admissionSchema = z.object({
  student_name: z
    .string()
    .min(2, "Student name must be at least 2 characters")
    .max(100),
  parent_name: z
    .string()
    .min(2, "Parent/Guardian name is required")
    .max(100),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().regex(phoneRegex, "Enter a valid phone number"),
  class_applied: z.enum(CLASS_OPTIONS, {
    errorMap: () => ({ message: "Please select a class" }),
  }),
  message: z.string().max(1000).optional().or(z.literal("")),
});
export type AdmissionInput = z.infer<typeof admissionSchema>;

// -------------------------------------------------------------- Contact ----
export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .regex(phoneRegex, "Enter a valid phone number")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;

// ----------------------------------------------------------- Newsletter ----
export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

// ----------------------------------------------------------------- Auth ----
export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
export type LoginInput = z.infer<typeof loginSchema>;

// --------------------------------------------------------------- Teacher ----
export const teacherSchema = z.object({
  name: z.string().min(2, "Name is required").max(100),
  qualification: z.string().min(2, "Qualification is required").max(200),
  experience: z.string().min(1, "Experience is required").max(50),
  subject: z.string().min(1, "Subject is required").max(100),
  bio: z.string().max(1000).optional().or(z.literal("")),
  photo: z.string().url("Enter a valid image URL").optional().or(z.literal("")),
  display_order: z.coerce.number().int().min(0).default(0),
});
export type TeacherInput = z.infer<typeof teacherSchema>;

// ---------------------------------------------------------------- Event ----
export const eventSchema = z.object({
  title: z.string().min(2, "Title is required").max(200),
  description: z.string().min(10, "Description is required"),
  location: z.string().max(200).optional().or(z.literal("")),
  event_date: z.string().min(1, "Event date is required"),
  image: z.string().url("Enter a valid image URL").optional().or(z.literal("")),
});
export type EventInput = z.infer<typeof eventSchema>;

// ----------------------------------------------------------------- News ----
export const newsSchema = z.object({
  title: z.string().min(2, "Title is required").max(200),
  content: z.string().min(10, "Content is required"),
  excerpt: z.string().max(300).optional().or(z.literal("")),
  featured_image: z
    .string()
    .url("Enter a valid image URL")
    .optional()
    .or(z.literal("")),
  is_notice: z.coerce.boolean().default(false),
});
export type NewsInput = z.infer<typeof newsSchema>;

// -------------------------------------------------------------- Gallery ----
export const gallerySchema = z.object({
  title: z.string().min(2, "Title is required").max(200),
  category: z.string().min(1, "Category is required"),
  image_url: z.string().url("Image is required"),
});
export type GalleryInput = z.infer<typeof gallerySchema>;

// ------------------------------------------------------- Admission status ----
export const admissionStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(ADMISSION_STATUSES),
});
