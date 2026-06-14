import { buildMetadata } from "@/lib/seo";
import { getGallery } from "@/lib/data";
import { GALLERY_CATEGORIES } from "@/lib/constants";
import { PageHero } from "@/components/page-hero";
import { GalleryGrid } from "@/components/gallery-grid";

export const metadata = buildMetadata({
  title: "Gallery",
  description:
    "Photo gallery of South Point Academy — campus, events, sports, cultural programmes and student achievements.",
  path: "/gallery",
});

export const revalidate = 60;

export default async function GalleryPage() {
  const images = await getGallery();

  return (
    <>
      <PageHero
        title="Photo Gallery"
        description="Explore moments from campus life, events, sports and cultural celebrations at South Point Academy."
        breadcrumb={[{ label: "Gallery" }]}
      />
      <section className="py-16 sm:py-24">
        <div className="container">
          <GalleryGrid
            images={images}
            categories={[...GALLERY_CATEGORIES]}
          />
        </div>
      </section>
    </>
  );
}
