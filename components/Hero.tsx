import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { organizationInfo } from "@/data/organization";

export function Hero() {
  const { hero, cac } = organizationInfo;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-cream-100/70 via-cream-50 to-cream-50 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-white px-3.5 py-1.5 text-xs font-medium text-forest-900 shadow-2xs">
            <HeartHandshake className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            <span>
              Registered Nigerian NGO &bull; CAC No. {cac.number}
            </span>
          </div>

          <h1
            id="main-heading"
            tabIndex={-1}
            className="mt-5 font-serif text-3xl leading-tight font-semibold tracking-tight text-forest-950 sm:text-4xl lg:text-5xl lg:leading-[1.15]"
          >
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal-700 sm:text-lg">
            {hero.supportingCopy}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest-900 px-7 py-3.5 text-sm font-semibold text-cream-50 shadow-sm transition-colors hover:bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900 sm:text-base"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href={hero.secondaryCta.href}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-forest-900/25 bg-white px-7 py-3.5 text-sm font-semibold text-forest-950 transition-colors hover:border-forest-900/50 hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900 sm:text-base"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-3xl bg-cream-200/70 p-2.5 shadow-lg sm:p-3.5">
            <div className="overflow-hidden rounded-2xl bg-cream-100">
              <img
                src={hero.image.src}
                alt={hero.image.alt}
                width={1280}
                height={720}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/11]"
              />
            </div>
            <p className="px-2 pt-2.5 pb-1 text-xs text-charcoal-600">
              Illustrative sample imagery representing compassionate elder care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
