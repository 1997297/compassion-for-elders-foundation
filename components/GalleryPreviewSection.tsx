import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";
import { getPublishedGalleryItems } from "@/data/gallery";
import { GalleryGrid } from "@/components/GalleryGrid";

export function GalleryPreviewSection() {
  const items = getPublishedGalleryItems().slice(0, 6);

  return (
    <section id="gallery" className="bg-cream-100/60 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Gallery Preview
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-forest-950 sm:text-3xl lg:text-4xl">
              Moments of Dignity, Care and Community
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-700 sm:text-base">
              Illustrative sample photographs showing the warmth and respect at
              the heart of elderly care. Once official foundation photographs are
              supplied, they can be published directly into this gallery.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-forest-900/25 bg-white px-6 py-3 text-sm font-semibold text-forest-950 transition-colors hover:border-forest-900/50 hover:bg-cream-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
          >
            <Images className="h-4 w-4 text-forest-800" aria-hidden="true" />
            <span>View Full Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10">
          <GalleryGrid items={items} />
        </div>
      </div>
    </section>
  );
}
