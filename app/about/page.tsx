import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarCheck2, FileBadge2, Landmark } from "lucide-react";
import { organizationInfo } from "@/data/organization";

export const metadata: Metadata = {
  title: `About Us | ${organizationInfo.name}`,
  description:
    "Learn about Compassion for Elders Foundation and our commitment to promoting kindness, dignity, and community care for older people.",
};

export default function AboutPage() {
  const { about, cac, name } = organizationInfo;

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-cream-300 bg-white px-4 py-2 text-sm font-medium text-wine-950 transition-colors hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>

        <div className="mt-8 max-w-3xl">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-wine-950 sm:text-4xl lg:text-5xl">
            About Us
          </h1>

          <p className="mt-4 text-base leading-relaxed text-charcoal-700 sm:text-lg">
            {about.introCopy}
          </p>

          {/* Verified official registration details */}
          <dl className="mt-7 grid gap-3 rounded-2xl border border-cream-200 bg-cream-50 p-5 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <FileBadge2
                className="mt-0.5 h-4 w-4 shrink-0 text-wine-800"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-medium text-charcoal-600">
                  CAC Registration
                </dt>
                <dd className="text-sm font-semibold text-wine-950">
                  No. {cac.number}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CalendarCheck2
                className="mt-0.5 h-4 w-4 shrink-0 text-wine-800"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-medium text-charcoal-600">
                  Date Registered
                </dt>
                <dd className="text-sm font-semibold text-wine-950">
                  {cac.registrationDate}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Landmark
                className="mt-0.5 h-4 w-4 shrink-0 text-wine-800"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-medium text-charcoal-600">
                  Registered Entity
                </dt>
                <dd className="text-sm font-semibold text-wine-950">
                  {name}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
