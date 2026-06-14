/**
 * Read-only data access for public pages and the admin dashboard.
 * Falls back to bundled seed data when Supabase is not configured so the
 * site renders out of the box.
 */
import "server-only";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type {
  Admission,
  ContactMessage,
  Database,
  EventRow,
  GalleryImage,
  NewsRow,
  Teacher,
} from "@/lib/database.types";
import {
  SEED_EVENTS,
  SEED_GALLERY,
  SEED_NEWS,
  SEED_TEACHERS,
} from "@/lib/seed-data";

// -------------------------------------------------------------- Teachers ----
export async function getTeachers(): Promise<Teacher[]> {
  if (!isSupabaseConfigured()) return SEED_TEACHERS;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("teachers")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error || !data) return SEED_TEACHERS;
  return data;
}

// ---------------------------------------------------------------- Events ----
export async function getEvents(): Promise<EventRow[]> {
  if (!isSupabaseConfigured()) return SEED_EVENTS;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("event_date", { ascending: false });
  if (error || !data) return SEED_EVENTS;
  return data;
}

export async function getEventBySlug(slug: string): Promise<EventRow | null> {
  if (!isSupabaseConfigured()) {
    return SEED_EVENTS.find((e) => e.slug === slug) ?? null;
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("events")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return data ?? null;
}

// ------------------------------------------------------------------ News ----
export async function getNews(): Promise<NewsRow[]> {
  if (!isSupabaseConfigured()) return SEED_NEWS;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("news")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return SEED_NEWS;
  return data;
}

export async function getNoticeBoard(): Promise<NewsRow[]> {
  const all = await getNews();
  return all.filter((n) => n.is_notice);
}

export async function getNewsBySlug(slug: string): Promise<NewsRow | null> {
  if (!isSupabaseConfigured()) {
    return SEED_NEWS.find((n) => n.slug === slug) ?? null;
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("news")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return data ?? null;
}

// --------------------------------------------------------------- Gallery ----
export async function getGallery(): Promise<GalleryImage[]> {
  if (!isSupabaseConfigured()) return SEED_GALLERY;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("gallery")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return SEED_GALLERY;
  return data;
}

// ------------------------------------------------------------ Admin only ----
export async function getAdmissions(): Promise<Admission[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("admissions")
    .select("*")
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  return data ?? [];
}

// ---------------------------------------------------- Dashboard counters ----
export interface DashboardStats {
  teachers: number;
  admissions: number;
  pendingAdmissions: number;
  events: number;
  news: number;
  gallery: number;
  unreadMessages: number;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  if (!isSupabaseConfigured()) {
    return {
      teachers: SEED_TEACHERS.length,
      admissions: 0,
      pendingAdmissions: 0,
      events: SEED_EVENTS.length,
      news: SEED_NEWS.length,
      gallery: SEED_GALLERY.length,
      unreadMessages: 0,
    };
  }
  const supabase = await createClient();
  type TableName = keyof Database["public"]["Tables"];
  const count = (table: TableName, filter?: (q: any) => any) => {
    const base = supabase
      .from(table)
      .select("*", { count: "exact", head: true });
    return filter ? filter(base) : base;
  };

  const [teachers, admissions, pending, events, news, gallery, unread] =
    await Promise.all([
      count("teachers"),
      count("admissions"),
      count("admissions", (q) => q.eq("status", "Pending")),
      count("events"),
      count("news"),
      count("gallery"),
      count("contact_messages", (q) => q.eq("is_read", false)),
    ]);

  return {
    teachers: teachers.count ?? 0,
    admissions: admissions.count ?? 0,
    pendingAdmissions: pending.count ?? 0,
    events: events.count ?? 0,
    news: news.count ?? 0,
    gallery: gallery.count ?? 0,
    unreadMessages: unread.count ?? 0,
  };
}
