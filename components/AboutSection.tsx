import Link from "next/link";
import { ArrowRight, Landmark, CalendarCheck2, FileBadge2 } from "lucide-react";
import { organizationInfo } from "@/data/organization";

export function AboutSection() {
  const { about, cac, name } = organizationInfo;

  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-cream-200 bg-cream-100 shadow-md lg:mx-0">
            <img
              src={about.image.src}
              alt={about.image.alt}
              width={810}
              height={1080}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
          <p className="mt-2.5 text-xs text-charcoal-600">
            Compassion for Elders Foundation outreach team during a community visit.
          </p>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            {about.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-forest-950 sm:text-3xl lg:text-4xl">
            {about.heading}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-charcoal-700 sm:text-lg">
            {about.introCopy}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-charcoal-600 sm:text-base">
            {about.secondaryCopy}
          </p>

          {/* Verified official registration details */}
          <dl className="mt-7 grid gap-3 rounded-2xl border border-cream-200 bg-cream-50 p-5 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <FileBadge2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-800" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-charcoal-600">
                  CAC Registration
                </dt>
                <dd className="text-sm font-semibold text-forest-950">
                  No. {cac.number}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-800" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-charcoal-600">
                  Date Registered
                </dt>
                <dd className="text-sm font-semibold text-forest-950">
                  {cac.registrationDate}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-forest-800" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-charcoal-600">
                  Registered Entity
                </dt>
                <dd className="text-sm font-semibold text-forest-950">
                  {name}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-8">
            <Link
              href={about.ctaHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
            >
              <span>{about.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
