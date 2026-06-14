"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/lib/database.types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface GalleryGridProps {
  images: GalleryImage[];
  categories?: string[];
  showFilter?: boolean;
}

export function GalleryGrid({
  images,
  categories,
  showFilter = true,
}: GalleryGridProps) {
  const [active, setActive] = React.useState<string>("All");
  const [lightbox, setLightbox] = React.useState<number | null>(null);

  const cats = React.useMemo(() => {
    if (categories) return ["All", ...categories];
    return ["All", ...Array.from(new Set(images.map((i) => i.category)))];
  }, [images, categories]);

  const filtered = React.useMemo(
    () =>
      active === "All"
        ? images
        : images.filter((i) => i.category === active),
    [images, active]
  );

  const close = React.useCallback(() => setLightbox(null), []);
  const next = React.useCallback(
    () => setLightbox((i) => (i === null ? i : (i + 1) % filtered.length)),
    [filtered.length]
  );
  const prev = React.useCallback(
    () =>
      setLightbox((i) =>
        i === null ? i : (i - 1 + filtered.length) % filtered.length
      ),
    [filtered.length]
  );

  React.useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, close, next, prev]);

  if (images.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        No images to display yet.
      </p>
    );
  }

  return (
    <div>
      {showFilter && cats.length > 2 && (
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {cats.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                active === cat
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((img, idx) => (
          <button
            key={img.id}
            onClick={() => setLightbox(idx)}
            className="group relative aspect-square overflow-hidden rounded-lg bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Image
              src={img.image_url}
              alt={img.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-black/0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="text-sm font-medium text-white">
                {img.title}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-4 top-4 rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white"
            onClick={close}
            aria-label="Close"
          >
            <X className="h-7 w-7" />
          </button>
          {filtered.length > 1 && (
            <>
              <button
                className="absolute left-3 rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white sm:left-6"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous image"
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
              <button
                className="absolute right-3 rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white sm:right-6"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next image"
              >
                <ChevronRight className="h-8 w-8" />
              </button>
            </>
          )}
          <figure
            className="relative max-h-[85vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative mx-auto aspect-[3/2] w-full">
              <Image
                src={filtered[lightbox].image_url}
                alt={filtered[lightbox].title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {filtered[lightbox].title}
              <span className="ml-2 text-white/50">
                ({lightbox + 1} / {filtered.length})
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
