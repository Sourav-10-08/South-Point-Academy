"use server";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  admissionSchema,
  contactSchema,
  newsletterSchema,
} from "@/lib/validations";
import { ActionResult, fail, NOT_CONFIGURED_MESSAGE, ok } from "./types";

/** Public: submit an online admission application. */
export async function submitAdmission(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const parsed = admissionSchema.safeParse({
    student_name: formData.get("student_name"),
    parent_name: formData.get("parent_name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    class_applied: formData.get("class_applied"),
    message: formData.get("message") ?? "",
  });

  if (!parsed.success) {
    return fail(
      "Please correct the highlighted fields.",
      parsed.error.flatten().fieldErrors
    );
  }

  if (!isSupabaseConfigured()) {
    // Demo mode: pretend success so the UX can be reviewed.
    return ok(
      "Application received (demo mode). Configure Supabase to store submissions."
    );
  }

  const supabase = await createClient();
  const { error } = await supabase.from("admissions").insert({
    ...parsed.data,
    message: parsed.data.message || null,
  });

  if (error) {
    return fail("Something went wrong. Please try again later.");
  }

  return ok(
    "Thank you! Your admission application has been submitted. Our team will contact you soon."
  );
}

/** Public: submit a contact / enquiry message. */
export async function submitContact(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return fail(
      "Please correct the highlighted fields.",
      parsed.error.flatten().fieldErrors
    );
  }

  if (!isSupabaseConfigured()) {
    return ok("Message received (demo mode). Configure Supabase to store it.");
  }

  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone || null,
    message: parsed.data.message,
  });

  if (error) {
    return fail("Something went wrong. Please try again later.");
  }

  return ok("Thank you for reaching out! We'll get back to you shortly.");
}

/** Public: subscribe an email to the newsletter. */
export async function subscribeNewsletter(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return fail("Please enter a valid email address.");
  }

  if (!isSupabaseConfigured()) {
    return ok("Subscribed (demo mode).");
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("newsletter_subscribers")
    .insert({ email: parsed.data.email });

  if (error) {
    // Unique violation → already subscribed.
    if (error.code === "23505") {
      return ok("You're already subscribed. Thank you!");
    }
    return fail("Subscription failed. Please try again.");
  }

  return ok("You're subscribed! Watch your inbox for school updates.");
}
