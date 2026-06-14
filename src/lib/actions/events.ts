"use server";

import { revalidatePath } from "next/cache";
import { eventSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";
import { getAdminClient } from "./guard";
import { ActionResult, fail, ok } from "./types";

function revalidateEvents() {
  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath("/");
}

/** Ensure the slug is unique by appending a short suffix if needed. */
async function uniqueSlug(
  supabase: NonNullable<Awaited<ReturnType<typeof getAdminClient>>>,
  base: string,
  ignoreId?: string
): Promise<string> {
  let slug = base || "event";
  let attempt = 0;
  // Try a few variants; collisions are extremely unlikely for a school site.
  while (attempt < 5) {
    const candidate = attempt === 0 ? slug : `${slug}-${attempt + 1}`;
    let query = supabase.from("events").select("id").eq("slug", candidate);
    if (ignoreId) query = query.neq("id", ignoreId);
    const { data } = await query.maybeSingle();
    if (!data) return candidate;
    attempt++;
  }
  return `${slug}-${Date.now()}`;
}

export async function createEvent(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const parsed = eventSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return fail("Please fix the errors below.", parsed.error.flatten().fieldErrors);
  }

  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");

  const slug = await uniqueSlug(supabase, slugify(parsed.data.title));
  const { error } = await supabase.from("events").insert({
    title: parsed.data.title,
    slug,
    description: parsed.data.description,
    location: parsed.data.location || null,
    event_date: parsed.data.event_date,
    image: parsed.data.image || null,
  });

  if (error) return fail("Could not create event.");
  revalidateEvents();
  return ok("Event created successfully.");
}

export async function updateEvent(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const id = formData.get("id")?.toString();
  if (!id) return fail("Missing event id.");

  const parsed = eventSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return fail("Please fix the errors below.", parsed.error.flatten().fieldErrors);
  }

  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");

  const slug = await uniqueSlug(supabase, slugify(parsed.data.title), id);
  const { error } = await supabase
    .from("events")
    .update({
      title: parsed.data.title,
      slug,
      description: parsed.data.description,
      location: parsed.data.location || null,
      event_date: parsed.data.event_date,
      image: parsed.data.image || null,
    })
    .eq("id", id);

  if (error) return fail("Could not update event.");
  revalidateEvents();
  return ok("Event updated successfully.");
}

export async function deleteEvent(id: string): Promise<ActionResult> {
  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) return fail("Could not delete event.");
  revalidateEvents();
  return ok("Event deleted.");
}
