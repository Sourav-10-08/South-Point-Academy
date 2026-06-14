"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { loginSchema } from "@/lib/validations";
import { ActionResult, fail, NOT_CONFIGURED_MESSAGE, ok } from "./types";

/** Admin login via Supabase email/password auth. */
export async function login(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return fail(
      "Please check your credentials.",
      parsed.error.flatten().fieldErrors
    );
  }

  if (!isSupabaseConfigured()) {
    return fail(NOT_CONFIGURED_MESSAGE);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return fail("Invalid email or password.");
  }

  return ok("Signed in successfully.");
}

/** Sign the admin out and return to the login page. */
export async function logout() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
