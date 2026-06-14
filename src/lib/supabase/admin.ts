import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";
import { SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL } from "./config";

/**
 * Privileged Supabase client using the service-role key. NEVER expose this
 * to the browser — only import it inside server-only code (Server Actions,
 * Route Handlers). Bypasses Row Level Security, so use carefully.
 */
export function createAdminClient() {
  return createClient<Database>(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
