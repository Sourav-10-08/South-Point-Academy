import "server-only";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Ensures there is an authenticated admin session before a mutating action
 * runs. Returns the authed Supabase client, or null when unauthorised /
 * unconfigured. RLS additionally enforces this at the database level.
 */
export async function getAdminClient() {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  return supabase;
}
