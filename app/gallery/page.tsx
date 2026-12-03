import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPublishedGalleryItems } from "@/data/gallery";
import { organizationInfo } from "@/data/organization";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: `Gallery | ${organizationInfo.name}`,
  description:
    "Photographs from Compassion for Elders Foundation community outreach visits, health check-ins, and fellowship with older adults.",
};

export default function GalleryPage() {
  const publishedItems = getPublishedGalleryItems();

  return (
    <section className="bg-cream-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#gallery"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-cream-300 bg-white px-4 py-2 text-sm font-medium text-wine-950 transition-colors hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>

        <div className="mt-8 max-w-2xl">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-wine-950 sm:text-4xl">
            Moments of Compassion &amp; Care
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal-700">
            Photographs from community outreach visits, health check-ins, and
            shared moments with older adults.
          </p>
        </div>

        <div className="mt-10">
          <GalleryGrid items={publishedItems} showCategoryFilter columns={4} />
        </div>
      </div>
    </section>
  );
}
