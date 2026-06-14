"use server";

import { revalidatePath } from "next/cache";
import { admissionStatusSchema } from "@/lib/validations";
import type { AdmissionStatus } from "@/lib/constants";
import { getAdminClient } from "./guard";
import { ActionResult, fail, ok } from "./types";

export async function updateAdmissionStatus(
  id: string,
  status: AdmissionStatus
): Promise<ActionResult> {
  const parsed = admissionStatusSchema.safeParse({ id, status });
  if (!parsed.success) return fail("Invalid request.");

  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");

  const { error } = await supabase
    .from("admissions")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id);

  if (error) return fail("Could not update status.");
  revalidatePath("/admin/admissions");
  revalidatePath("/admin");
  return ok(`Application marked as ${status}.`);
}

export async function deleteAdmission(id: string): Promise<ActionResult> {
  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");
  const { error } = await supabase.from("admissions").delete().eq("id", id);
  if (error) return fail("Could not delete application.");
  revalidatePath("/admin/admissions");
  revalidatePath("/admin");
  return ok("Application deleted.");
}
