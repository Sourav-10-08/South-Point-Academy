"use server";

import { revalidatePath } from "next/cache";
import { getAdminClient } from "./guard";
import { ActionResult, fail, ok } from "./types";

export async function markMessageRead(
  id: string,
  isRead = true
): Promise<ActionResult> {
  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");
  const { error } = await supabase
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id);
  if (error) return fail("Could not update message.");
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
  return ok(isRead ? "Marked as read." : "Marked as unread.");
}

export async function deleteMessage(id: string): Promise<ActionResult> {
  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");
  const { error } = await supabase
    .from("contact_messages")
    .delete()
    .eq("id", id);
  if (error) return fail("Could not delete message.");
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
  return ok("Message deleted.");
}
