"use server";

import { revalidatePath } from "next/cache";
import { newsSchema } from "@/lib/validations";
import { slugify, truncate } from "@/lib/utils";
import { getAdminClient } from "./guard";
import { ActionResult, fail, ok } from "./types";

function revalidateNews() {
  revalidatePath("/admin/news");
  revalidatePath("/news");
  revalidatePath("/");
}

async function uniqueSlug(
  supabase: NonNullable<Awaited<ReturnType<typeof getAdminClient>>>,
  base: string,
  ignoreId?: string
): Promise<string> {
  const slug = base || "news";
  let attempt = 0;
  while (attempt < 5) {
    const candidate = attempt === 0 ? slug : `${slug}-${attempt + 1}`;
    let query = supabase.from("news").select("id").eq("slug", candidate);
    if (ignoreId) query = query.neq("id", ignoreId);
    const { data } = await query.maybeSingle();
    if (!data) return candidate;
    attempt++;
  }
  return `${slug}-${Date.now()}`;
}

export async function createNews(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const parsed = newsSchema.safeParse({
    ...Object.fromEntries(formData),
    is_notice: formData.get("is_notice") === "on" || formData.get("is_notice") === "true",
  });
  if (!parsed.success) {
    return fail("Please fix the errors below.", parsed.error.flatten().fieldErrors);
  }

  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");

  const slug = await uniqueSlug(supabase, slugify(parsed.data.title));
  const { error } = await supabase.from("news").insert({
    title: parsed.data.title,
    slug,
    content: parsed.data.content,
    excerpt: parsed.data.excerpt || truncate(parsed.data.content, 160),
    featured_image: parsed.data.featured_image || null,
    is_notice: parsed.data.is_notice,
  });

  if (error) return fail("Could not publish news.");
  revalidateNews();
  return ok("News published successfully.");
}

export async function updateNews(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const id = formData.get("id")?.toString();
  if (!id) return fail("Missing news id.");

  const parsed = newsSchema.safeParse({
    ...Object.fromEntries(formData),
    is_notice: formData.get("is_notice") === "on" || formData.get("is_notice") === "true",
  });
  if (!parsed.success) {
    return fail("Please fix the errors below.", parsed.error.flatten().fieldErrors);
  }

  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");

  const slug = await uniqueSlug(supabase, slugify(parsed.data.title), id);
  const { error } = await supabase
    .from("news")
    .update({
      title: parsed.data.title,
      slug,
      content: parsed.data.content,
      excerpt: parsed.data.excerpt || truncate(parsed.data.content, 160),
      featured_image: parsed.data.featured_image || null,
      is_notice: parsed.data.is_notice,
    })
    .eq("id", id);

  if (error) return fail("Could not update news.");
  revalidateNews();
  return ok("News updated successfully.");
}

export async function deleteNews(id: string): Promise<ActionResult> {
  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");
  const { error } = await supabase.from("news").delete().eq("id", id);
  if (error) return fail("Could not delete news.");
  revalidateNews();
  return ok("News deleted.");
}
