import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { organizationInfo } from "@/data/organization";

const STARBURST_CLIP_PATH =
  "M 0.5000 0.0050 C 0.5520 0.0050, 0.5656 0.0776, 0.6100 0.0895 C 0.6544 0.1014, 0.7025 0.0453, 0.7475 0.0713 C 0.7925 0.0973, 0.7680 0.1670, 0.8005 0.1995 C 0.8330 0.2320, 0.9027 0.2075, 0.9287 0.2525 C 0.9547 0.2975, 0.8986 0.3456, 0.9105 0.3900 C 0.9224 0.4344, 0.9950 0.4480, 0.9950 0.5000 C 0.9950 0.5520, 0.9224 0.5656, 0.9105 0.6100 C 0.8986 0.6544, 0.9547 0.7025, 0.9287 0.7475 C 0.9027 0.7925, 0.8330 0.7680, 0.8005 0.8005 C 0.7680 0.8330, 0.7925 0.9027, 0.7475 0.9287 C 0.7025 0.9547, 0.6544 0.8986, 0.6100 0.9105 C 0.5656 0.9224, 0.5520 0.9950, 0.5000 0.9950 C 0.4480 0.9950, 0.4344 0.9224, 0.3900 0.9105 C 0.3456 0.8986, 0.2975 0.9547, 0.2525 0.9287 C 0.2075 0.9027, 0.2320 0.8330, 0.1995 0.8005 C 0.1670 0.7680, 0.0973 0.7925, 0.0713 0.7475 C 0.0453 0.7025, 0.1014 0.6544, 0.0895 0.6100 C 0.0776 0.5656, 0.0050 0.5520, 0.0050 0.5000 C 0.0050 0.4480, 0.0776 0.4344, 0.0895 0.3900 C 0.1014 0.3456, 0.0453 0.2975, 0.0713 0.2525 C 0.0973 0.2075, 0.1670 0.2320, 0.1995 0.1995 C 0.2320 0.1670, 0.2075 0.0973, 0.2525 0.0713 C 0.2975 0.0453, 0.3456 0.1014, 0.3900 0.0895 C 0.4344 0.0776, 0.4480 0.0050, 0.5000 0.0050 Z";

export function Hero() {
  const { hero, cac } = organizationInfo;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-cream-100/70 via-cream-50 to-cream-50 pt-10 pb-14 sm:pt-14 sm:pb-16 lg:flex lg:min-h-[max(560px,47vw)] lg:items-center lg:py-16"
    >
      {/* Normalized SVG clipPath definition for the scalloped starburst frame */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="pointer-events-none absolute overflow-hidden"
      >
        <defs>
          <clipPath id="hero-starburst-clip" clipPathUnits="objectBoundingBox">
            <path d={STARBURST_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Left text column (kept strictly left of the horizontal midpoint on desktop) */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="lg:w-[46%] lg:pr-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-wine-200 bg-white px-3.5 py-1.5 text-xs font-medium text-wine-900 shadow-2xs">
            <HeartHandshake className="h-3.5 w-3.5 text-wine-800" aria-hidden="true" />
            <span>
              Registered Nigerian NGO &bull; CAC No. {cac.number}
            </span>
          </div>

          <h1
            id="main-heading"
            tabIndex={-1}
            className="mt-5 font-serif text-3xl leading-tight font-semibold tracking-tight text-wine-950 sm:text-4xl lg:text-5xl lg:leading-[1.15]"
          >
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal-700 sm:text-lg">
            {hero.supportingCopy}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-wine-900 px-7 py-3.5 text-sm font-semibold text-cream-50 shadow-sm transition-colors hover:bg-wine-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900 sm:text-base"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href={hero.secondaryCta.href}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-wine-900/25 bg-white px-7 py-3.5 text-sm font-semibold text-wine-950 transition-colors hover:border-wine-900/50 hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900 sm:text-base"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>

          <p className="mt-6 text-xs text-charcoal-600">
            Illustrative sample imagery representing compassionate elder care.
          </p>
        </div>
      </div>

      {/* Rounded starburst image frame: stacked below on mobile; starts at 50% and bleeds slightly right on desktop */}
      <div className="mx-auto mt-10 w-full max-w-[380px] px-4 sm:max-w-[480px] sm:px-6 lg:absolute lg:top-1/2 lg:left-1/2 lg:mx-0 lg:mt-0 lg:w-[53vw] lg:max-w-none lg:-translate-y-1/2 lg:px-0">
        <div className="relative aspect-[5/4] w-full drop-shadow-[0_18px_38px_rgba(61,14,27,0.16)]">
          <div
            className="h-full w-full bg-cream-200"
            style={{ clipPath: "url(#hero-starburst-clip)" }}
          >
            <img
              src={hero.image.src}
              alt={hero.image.alt}
              width={1280}
              height={720}
              fetchPriority="high"
              className="h-full w-full object-cover object-[58%_center]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
