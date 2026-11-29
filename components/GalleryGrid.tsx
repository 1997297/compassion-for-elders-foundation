"use client";

import { useMemo, useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import {
  galleryCategories,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";

interface GalleryGridProps {
  items: GalleryItem[];
  showCategoryFilter?: boolean;
}

export function GalleryGrid({
  items,
  showCategoryFilter = false,
}: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const openLightbox = (
    item: GalleryItem,
    trigger: HTMLButtonElement
  ) => {
    lastTriggerRef.current = trigger;
    setActiveItem(item);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setActiveItem(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <div>
      {showCategoryFilter && (
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter gallery by category"
        >
          {galleryCategories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-10 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900 ${
                  isSelected
                    ? "bg-forest-900 text-cream-50 shadow-xs"
                    : "border border-cream-300 bg-white text-charcoal-700 hover:bg-cream-100 hover:text-forest-950"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <figure
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-xs transition-shadow hover:shadow-md"
          >
            <button
              type="button"
              onClick={(e) => openLightbox(item, e.currentTarget)}
              aria-label={`View larger image: ${item.caption}`}
              className="relative aspect-[3/4] w-full overflow-hidden bg-cream-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={810}
                height={1080}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest-950/75 text-cream-50 opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <ZoomIn className="h-4 w-4" />
              </span>
            </button>

            <figcaption className="flex flex-1 flex-col justify-between gap-2 p-4">
              <p className="text-sm leading-snug font-medium text-charcoal-900">
                {item.caption}
              </p>
              <span className="inline-flex w-fit rounded-full bg-cream-100 px-2.5 py-0.5 text-xs font-medium text-forest-900">
                {item.category}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Native accessible modal lightbox */}
      <dialog
        ref={dialogRef}
        aria-label={activeItem ? activeItem.caption : "Gallery photo preview"}
        className="gallery-dialog"
        onClose={() => {
          setActiveItem(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeLightbox();
          }
        }}
      >
        {activeItem && (
          <div className="overflow-hidden rounded-2xl bg-cream-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-cream-200 px-5 py-3.5">
              <span className="rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold text-forest-900">
                {activeItem.category}
              </span>
              <button
                type="button"
                autoFocus
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-cream-300 bg-white text-forest-950 transition-colors hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-charcoal-900">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                width={1200}
                height={900}
                className="max-h-[70dvh] w-full object-contain"
              />
            </div>
            <div className="px-5 py-4">
              <p className="text-sm font-medium text-charcoal-900">
                {activeItem.caption}
              </p>
              {activeItem.isSample && (
                <p className="mt-1 text-xs text-charcoal-600">
                  Illustrative sample photograph — ready to be replaced by
                  official foundation photography.
                </p>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
