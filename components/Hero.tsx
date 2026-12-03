import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { organizationInfo } from "@/data/organization";

const STARBURST_PATH =
  "M 510.0 -230.0 C 544.0 -230.0, 574.4 -173.0, 611.5 -164.6 C 648.5 -156.1, 700.6 -194.2, 731.3 -179.5 C 761.9 -164.7, 764.6 -100.2, 794.3 -76.5 C 824.0 -52.8, 887.5 -64.6, 908.7 -38.0 C 929.9 -11.4, 904.4 47.9, 920.8 82.1 C 937.3 116.4, 999.6 133.4, 1007.2 166.5 C 1014.8 199.7, 966.0 242.0, 966.0 280.0 C 966.0 318.0, 1014.8 360.3, 1007.2 393.5 C 999.6 426.6, 937.3 443.6, 920.8 477.9 C 904.4 512.1, 929.9 571.4, 908.7 598.0 C 887.5 624.6, 824.0 612.8, 794.3 636.5 C 764.6 660.2, 761.9 724.7, 731.3 739.5 C 700.6 754.2, 648.5 716.1, 611.5 724.6 C 574.4 733.0, 544.0 790.0, 510.0 790.0 C 476.0 790.0, 445.6 733.0, 408.5 724.6 C 371.5 716.1, 319.4 754.2, 288.7 739.5 C 258.1 724.7, 255.4 660.2, 225.7 636.5 C 196.0 612.8, 132.5 624.6, 111.3 598.0 C 90.1 571.4, 115.6 512.1, 99.2 477.9 C 82.7 443.6, 20.4 426.6, 12.8 393.5 C 5.2 360.3, 54.0 318.0, 54.0 280.0 C 54.0 242.0, 5.2 199.7, 12.8 166.5 C 20.4 133.4, 82.7 116.4, 99.2 82.1 C 115.6 47.9, 90.1 -11.4, 111.3 -38.0 C 132.5 -64.6, 196.0 -52.8, 225.7 -76.5 C 255.4 -100.2, 258.1 -164.7, 288.7 -179.5 C 319.4 -194.2, 371.5 -156.1, 408.5 -164.6 C 445.6 -173.0, 476.0 -230.0, 510.0 -230.0 Z";

export function Hero() {
  const { hero } = organizationInfo;

  return (
    <section
      id="top"
      className="relative flex items-center overflow-hidden max-md:min-h-[clamp(23rem,18rem+22vw,30rem)] max-md:bg-wine-950 max-md:py-[clamp(2rem,1.2rem+3.2vw,3.5rem)] md:min-h-[clamp(16.5rem,9rem+26vw,35rem)] md:bg-gradient-to-b md:from-cream-100/70 md:via-cream-50 md:to-cream-50 md:py-[clamp(1.25rem,0.4rem+3.2vw,3.75rem)]"
    >
      {/* Mobile (<768px): full-bleed background photo + directional wine gradient overlay */}
      <div className="pointer-events-none absolute inset-0 md:hidden">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover max-sm:object-[36%_center] sm:object-[25%_center]"
        />
        <div aria-hidden="true" className="hero-mobile-overlay absolute inset-0" />
      </div>

      {/* Hero text & CTAs — right column on mobile (<768px), left column on desktop (md+) */}
      <div className="relative z-10 mx-auto w-full max-w-6xl max-md:px-4 md:px-[clamp(0.875rem,0.5rem+1.8vw,2rem)]">
        <div className="max-md:ml-auto max-md:w-[58%] max-md:pl-2 md:w-[46%] md:pr-4 lg:w-[43%]">
          <h1
            id="main-heading"
            tabIndex={-1}
            className="font-serif font-semibold tracking-tight text-balance max-md:text-[clamp(1.25rem,0.5rem+3.75vw,2.35rem)] max-md:leading-[1.12] max-md:text-cream-50 md:text-[clamp(1.1875rem,0.6rem+2.85vw,2.95rem)] md:leading-[1.15] md:text-wine-950"
          >
            {hero.headline}
          </h1>

          <p className="text-pretty max-md:mt-[clamp(0.625rem,0.35rem+1.2vw,1.125rem)] max-md:text-[clamp(0.8125rem,0.64rem+0.85vw,1.0625rem)] max-md:leading-[1.48] max-md:text-cream-100/95 md:mt-[clamp(0.625rem,0.35rem+1.1vw,1.25rem)] md:max-w-xl md:text-[clamp(0.75rem,0.62rem+0.6vw,1.125rem)] md:leading-[1.55] md:text-charcoal-700">
            {hero.supportingCopy}
          </p>

          <div className="flex max-md:mt-[clamp(1rem,0.6rem+1.6vw,1.625rem)] max-md:flex-col max-md:items-start max-md:gap-2.5 sm:max-md:flex-row sm:max-md:flex-wrap sm:max-md:items-center md:mt-[clamp(0.875rem,0.45rem+1.7vw,2rem)] md:flex-row md:flex-wrap md:items-center md:gap-[clamp(0.5rem,0.35rem+0.6vw,0.875rem)]">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 max-md:min-h-[clamp(2.375rem,2.1rem+1vw,2.875rem)] max-md:gap-1.5 max-md:bg-cream-50 max-md:px-[clamp(0.875rem,0.6rem+1.2vw,1.5rem)] max-md:py-2 max-md:text-[clamp(0.75rem,0.65rem+0.45vw,0.9375rem)] max-md:text-wine-950 max-md:hover:bg-cream-100 max-md:focus-visible:outline-cream-50 md:min-h-[clamp(2.25rem,1.9rem+1.1vw,3rem)] md:gap-[clamp(0.3rem,0.2rem+0.3vw,0.5rem)] md:bg-wine-900 md:px-[clamp(0.6875rem,0.3rem+1.6vw,1.75rem)] md:py-[clamp(0.45rem,0.3rem+0.6vw,0.85rem)] md:text-[clamp(0.6875rem,0.56rem+0.5vw,0.95rem)] md:text-cream-50 md:hover:bg-wine-800 md:focus-visible:outline-wine-900"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight
                className="shrink-0 max-md:h-3.5 max-md:w-3.5 md:h-[clamp(0.75rem,0.65rem+0.3vw,1rem)] md:w-[clamp(0.75rem,0.65rem+0.3vw,1rem)]"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 max-md:min-h-[clamp(2.375rem,2.1rem+1vw,2.875rem)] max-md:border-cream-50/70 max-md:bg-wine-950/55 max-md:px-[clamp(0.875rem,0.6rem+1.2vw,1.5rem)] max-md:py-2 max-md:text-[clamp(0.75rem,0.65rem+0.45vw,0.9375rem)] max-md:text-cream-50 max-md:hover:bg-wine-950/75 max-md:focus-visible:outline-cream-50 md:min-h-[clamp(2.25rem,1.9rem+1.1vw,3rem)] md:border-wine-900/25 md:bg-white md:px-[clamp(0.6875rem,0.3rem+1.6vw,1.75rem)] md:py-[clamp(0.45rem,0.3rem+0.6vw,0.85rem)] md:text-[clamp(0.6875rem,0.56rem+0.5vw,0.95rem)] md:text-wine-950 md:hover:border-wine-900/50 md:hover:bg-cream-100 md:focus-visible:outline-wine-900"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop (md and up): oversized full-height rotating starburst mask on the right */}
      <div className="pointer-events-none hidden md:absolute md:top-0 md:right-0 md:block md:h-full md:w-[52%] lg:w-[53%]">
        <svg
          role="img"
          aria-label={hero.image.alt}
          className="h-full w-full drop-shadow-[-12px_0_28px_rgba(61,14,27,0.14)]"
        >
          <defs>
            <mask
              id="hero-starburst-mask"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="100%"
              height="100%"
            >
              <svg
                x="0"
                y="0"
                width="100%"
                height="100%"
                viewBox="0 0 760 560"
                preserveAspectRatio="xMinYMid slice"
              >
                <g
                  className="hero-starburst-rotate"
                  style={{ transformOrigin: "510px 280px" }}
                >
                  <path d={STARBURST_PATH} fill="#ffffff" />
                </g>
              </svg>
            </mask>
          </defs>
          <image
            href={hero.image.src}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#hero-starburst-mask)"
          />
        </svg>
      </div>
    </section>
  );
}
