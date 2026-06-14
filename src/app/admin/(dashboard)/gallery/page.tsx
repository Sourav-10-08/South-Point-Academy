import Image from "next/image";
import { getGallery } from "@/lib/data";
import { deleteGalleryImage } from "@/lib/actions/gallery";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AdminPageHeader } from "@/components/admin/page-header";
import { GalleryUploadDialog } from "@/components/admin/gallery-upload-dialog";
import { DeleteButton } from "@/components/admin/delete-button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const images = await getGallery();

  return (
    <div>
      <AdminPageHeader
        title="Manage Gallery"
        description="Upload and organise photos. Files are stored in Supabase Storage."
        action={<GalleryUploadDialog />}
      />

      {!isSupabaseConfigured() && (
        <p className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
          Demo mode: uploads require a configured Supabase Storage bucket.
        </p>
      )}

      {images.length === 0 ? (
        <Card className="p-10 text-center text-muted-foreground">
          No images yet.
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((img) => (
            <Card key={img.id} className="group overflow-hidden">
              <div className="relative aspect-square bg-muted">
                <Image
                  src={img.image_url}
                  alt={img.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute right-1 top-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="rounded-md bg-background/90 backdrop-blur">
                    <DeleteButton
                      action={deleteGalleryImage.bind(
                        null,
                        img.id,
                        img.image_url
                      )}
                      itemName={img.title}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 p-2.5">
                <p className="truncate text-xs font-medium">{img.title}</p>
                <Badge variant="secondary" className="shrink-0 text-[10px]">
                  {img.category}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
