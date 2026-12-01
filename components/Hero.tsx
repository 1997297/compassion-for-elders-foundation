import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { organizationInfo } from "@/data/organization";

const STARBURST_CLIP_PATH =
  "M 0.5000 0.0000 C 0.5280 0.0000, 0.5457 0.0961, 0.5790 0.1028 C 0.6124 0.1094, 0.6655 0.0273, 0.6913 0.0381 C 0.7172 0.0488, 0.6967 0.1444, 0.7250 0.1633 C 0.7533 0.1821, 0.8338 0.1266, 0.8536 0.1464 C 0.8734 0.1662, 0.8179 0.2467, 0.8367 0.2750 C 0.8556 0.3033, 0.9512 0.2828, 0.9619 0.3087 C 0.9727 0.3345, 0.8906 0.3876, 0.8972 0.4210 C 0.9039 0.4543, 1.0000 0.4720, 1.0000 0.5000 C 1.0000 0.5280, 0.9039 0.5457, 0.8972 0.5790 C 0.8906 0.6124, 0.9727 0.6655, 0.9619 0.6913 C 0.9512 0.7172, 0.8556 0.6967, 0.8367 0.7250 C 0.8179 0.7533, 0.8734 0.8338, 0.8536 0.8536 C 0.8338 0.8734, 0.7533 0.8179, 0.7250 0.8367 C 0.6967 0.8556, 0.7172 0.9512, 0.6913 0.9619 C 0.6655 0.9727, 0.6124 0.8906, 0.5790 0.8972 C 0.5457 0.9039, 0.5280 1.0000, 0.5000 1.0000 C 0.4720 1.0000, 0.4543 0.9039, 0.4210 0.8972 C 0.3876 0.8906, 0.3345 0.9727, 0.3087 0.9619 C 0.2828 0.9512, 0.3033 0.8556, 0.2750 0.8367 C 0.2467 0.8179, 0.1662 0.8734, 0.1464 0.8536 C 0.1266 0.8338, 0.1821 0.7533, 0.1633 0.7250 C 0.1444 0.6967, 0.0488 0.7172, 0.0381 0.6913 C 0.0273 0.6655, 0.1094 0.6124, 0.1028 0.5790 C 0.0961 0.5457, 0.0000 0.5280, 0.0000 0.5000 C 0.0000 0.4720, 0.0961 0.4543, 0.1028 0.4210 C 0.1094 0.3876, 0.0273 0.3345, 0.0381 0.3087 C 0.0488 0.2828, 0.1444 0.3033, 0.1633 0.2750 C 0.1821 0.2467, 0.1266 0.1662, 0.1464 0.1464 C 0.1662 0.1266, 0.2467 0.1821, 0.2750 0.1633 C 0.3033 0.1444, 0.2828 0.0488, 0.3087 0.0381 C 0.3345 0.0273, 0.3876 0.1094, 0.4210 0.1028 C 0.4543 0.0961, 0.4720 0.0000, 0.5000 0.0000 Z";

export function Hero() {
  const { hero, cac } = organizationInfo;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-cream-100/70 via-cream-50 to-cream-50 pt-10 pb-8 sm:pt-14 sm:pb-10 lg:flex lg:min-h-[620px] lg:items-center lg:py-20"
    >
      {/* Normalized SVG clipPath definition for the 16-lobe rounded starburst frame */}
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

      {/* Left text column (strictly left of the horizontal midpoint on desktop) */}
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

      {/* Full-height right-half starburst on desktop (bleeding slightly off right edge); stacked full-width on mobile/tablet */}
      <div className="mt-8 h-[280px] w-full px-4 sm:h-[360px] sm:px-6 md:h-[420px] lg:absolute lg:top-0 lg:left-1/2 lg:mt-0 lg:h-full lg:w-[53%] lg:px-0">
        <div className="h-full w-full drop-shadow-[0_18px_38px_rgba(61,14,27,0.15)]">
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
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
