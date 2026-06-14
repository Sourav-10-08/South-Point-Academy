"use server";

import { revalidatePath } from "next/cache";
import { teacherSchema } from "@/lib/validations";
import { getAdminClient } from "./guard";
import { ActionResult, fail, ok } from "./types";

function revalidateTeachers() {
  revalidatePath("/admin/teachers");
  revalidatePath("/faculty");
  revalidatePath("/");
}

export async function createTeacher(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const parsed = teacherSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return fail("Please fix the errors below.", parsed.error.flatten().fieldErrors);
  }

  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");

  const { error } = await supabase.from("teachers").insert({
    name: parsed.data.name,
    qualification: parsed.data.qualification,
    experience: parsed.data.experience,
    subject: parsed.data.subject,
    bio: parsed.data.bio || null,
    photo: parsed.data.photo || null,
    display_order: parsed.data.display_order,
  });

  if (error) return fail("Could not create teacher.");
  revalidateTeachers();
  return ok("Teacher added successfully.");
}

export async function updateTeacher(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const id = formData.get("id")?.toString();
  if (!id) return fail("Missing teacher id.");

  const parsed = teacherSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return fail("Please fix the errors below.", parsed.error.flatten().fieldErrors);
  }

  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");

  const { error } = await supabase
    .from("teachers")
    .update({
      name: parsed.data.name,
      qualification: parsed.data.qualification,
      experience: parsed.data.experience,
      subject: parsed.data.subject,
      bio: parsed.data.bio || null,
      photo: parsed.data.photo || null,
      display_order: parsed.data.display_order,
    })
    .eq("id", id);

  if (error) return fail("Could not update teacher.");
  revalidateTeachers();
  return ok("Teacher updated successfully.");
}

export async function deleteTeacher(id: string): Promise<ActionResult> {
  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");
  const { error } = await supabase.from("teachers").delete().eq("id", id);
  if (error) return fail("Could not delete teacher.");
  revalidateTeachers();
  return ok("Teacher deleted.");
}
