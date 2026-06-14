"use server";

import { revalidatePath } from "next/cache";
import { STORAGE_BUCKET } from "@/lib/supabase/config";
import { slugify } from "@/lib/utils";
import { getAdminClient } from "./guard";
import { ActionResult, fail, ok } from "./types";

function revalidateGallery() {
  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
  revalidatePath("/");
}

/**
 * Upload an image to Supabase Storage and create a gallery record.
 * Accepts either an uploaded File ("file") or an existing image URL.
 */
export async function createGalleryImage(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const title = formData.get("title")?.toString().trim();
  const category = formData.get("category")?.toString().trim() || "Campus";
  const imageUrlInput = formData.get("image_url")?.toString().trim();
  const file = formData.get("file");

  if (!title) return fail("Title is required.");

  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");

  let imageUrl = imageUrlInput || "";

  if (file instanceof File && file.size > 0) {
    if (!file.type.startsWith("image/")) {
      return fail("Only image files are allowed.");
    }
    if (file.size > 5 * 1024 * 1024) {
      return fail("Image must be smaller than 5 MB.");
    }
    const ext = file.name.split(".").pop() || "jpg";
    const path = `gallery/${slugify(title)}-${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(path, file, { cacheControl: "3600", upsert: false });
    if (uploadError) return fail(`Upload failed: ${uploadError.message}`);

    const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
    imageUrl = data.publicUrl;
  }

  if (!imageUrl) return fail("Provide an image file or an image URL.");

  const { error } = await supabase
    .from("gallery")
    .insert({ title, category, image_url: imageUrl });

  if (error) return fail("Could not save gallery image.");
  revalidateGallery();
  return ok("Image added to the gallery.");
}

export async function deleteGalleryImage(
  id: string,
  imageUrl: string
): Promise<ActionResult> {
  const supabase = await getAdminClient();
  if (!supabase) return fail("You must be signed in.");

  // Best-effort: remove the storage object if it lives in our bucket.
  const marker = `/storage/v1/object/public/${STORAGE_BUCKET}/`;
  if (imageUrl.includes(marker)) {
    const path = imageUrl.split(marker)[1];
    if (path) await supabase.storage.from(STORAGE_BUCKET).remove([path]);
  }

  const { error } = await supabase.from("gallery").delete().eq("id", id);
  if (error) return fail("Could not delete image.");
  revalidateGallery();
  return ok("Image deleted.");
}
