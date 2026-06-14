/**
 * TypeScript definitions that mirror the PostgreSQL schema in
 * `supabase/schema.sql`. Keep this in sync when the schema changes.
 *
 * Each table includes a `Relationships` field as required by the
 * `@supabase/supabase-js` generic type helpers.
 */

export type AdmissionStatus = "Pending" | "Approved" | "Rejected";

export interface Database {
  public: {
    Tables: {
      teachers: {
        Row: {
          id: string;
          name: string;
          photo: string | null;
          qualification: string;
          experience: string;
          subject: string;
          bio: string | null;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          photo?: string | null;
          qualification: string;
          experience: string;
          subject: string;
          bio?: string | null;
          display_order?: number;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["teachers"]["Insert"]>;
        Relationships: [];
      };
      admissions: {
        Row: {
          id: string;
          student_name: string;
          parent_name: string;
          email: string;
          phone: string;
          class_applied: string;
          message: string | null;
          status: AdmissionStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_name: string;
          parent_name: string;
          email: string;
          phone: string;
          class_applied: string;
          message?: string | null;
          status?: AdmissionStatus;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["admissions"]["Insert"]>;
        Relationships: [];
      };
      events: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string;
          image: string | null;
          location: string | null;
          event_date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description: string;
          image?: string | null;
          location?: string | null;
          event_date: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["events"]["Insert"]>;
        Relationships: [];
      };
      news: {
        Row: {
          id: string;
          title: string;
          slug: string;
          content: string;
          excerpt: string | null;
          featured_image: string | null;
          is_notice: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          content: string;
          excerpt?: string | null;
          featured_image?: string | null;
          is_notice?: boolean;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["news"]["Insert"]>;
        Relationships: [];
      };
      gallery: {
        Row: {
          id: string;
          title: string;
          image_url: string;
          category: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          image_url: string;
          category: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["gallery"]["Insert"]>;
        Relationships: [];
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string | null;
          message: string;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone?: string | null;
          message: string;
          is_read?: boolean;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["contact_messages"]["Insert"]
        >;
        Relationships: [];
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["newsletter_subscribers"]["Insert"]
        >;
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      admission_status: AdmissionStatus;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// Convenience row aliases used throughout the app.
export type Teacher = Database["public"]["Tables"]["teachers"]["Row"];
export type Admission = Database["public"]["Tables"]["admissions"]["Row"];
export type EventRow = Database["public"]["Tables"]["events"]["Row"];
export type NewsRow = Database["public"]["Tables"]["news"]["Row"];
export type GalleryImage = Database["public"]["Tables"]["gallery"]["Row"];
export type ContactMessage =
  Database["public"]["Tables"]["contact_messages"]["Row"];
