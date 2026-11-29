import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPublishedGalleryItems } from "@/data/gallery";
import { organizationInfo } from "@/data/organization";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: `Gallery | ${organizationInfo.name}`,
  description:
    "Illustrative gallery preview for Compassion for Elders Foundation, organized for future content management.",
};

export default function GalleryPage() {
  const publishedItems = getPublishedGalleryItems();

  return (
    <section className="bg-cream-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#gallery"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-cream-300 bg-white px-4 py-2 text-sm font-medium text-forest-950 transition-colors hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>

        <div className="mt-8 max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            Full Gallery Preview
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-forest-950 sm:text-4xl">
            Moments of Compassion &amp; Care
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal-700">
            All photographs currently displayed are illustrative sample images
            representing elder care and community support. The gallery structure
            is organized by category and publication status so official
            foundation photographs can be uploaded and managed smoothly in Phase
            2.
          </p>
        </div>

        <div className="mt-10">
          <GalleryGrid items={publishedItems} showCategoryFilter />
        </div>
      </div>
    </section>
  );
}
