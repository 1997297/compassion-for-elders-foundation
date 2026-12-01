import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { organizationInfo } from "@/data/organization";

const DESKTOP_STARBURST_PATH =
  "M 510.0 -230.0 C 544.0 -230.0, 574.4 -173.0, 611.5 -164.6 C 648.5 -156.1, 700.6 -194.2, 731.3 -179.5 C 761.9 -164.7, 764.6 -100.2, 794.3 -76.5 C 824.0 -52.8, 887.5 -64.6, 908.7 -38.0 C 929.9 -11.4, 904.4 47.9, 920.8 82.1 C 937.3 116.4, 999.6 133.4, 1007.2 166.5 C 1014.8 199.7, 966.0 242.0, 966.0 280.0 C 966.0 318.0, 1014.8 360.3, 1007.2 393.5 C 999.6 426.6, 937.3 443.6, 920.8 477.9 C 904.4 512.1, 929.9 571.4, 908.7 598.0 C 887.5 624.6, 824.0 612.8, 794.3 636.5 C 764.6 660.2, 761.9 724.7, 731.3 739.5 C 700.6 754.2, 648.5 716.1, 611.5 724.6 C 574.4 733.0, 544.0 790.0, 510.0 790.0 C 476.0 790.0, 445.6 733.0, 408.5 724.6 C 371.5 716.1, 319.4 754.2, 288.7 739.5 C 258.1 724.7, 255.4 660.2, 225.7 636.5 C 196.0 612.8, 132.5 624.6, 111.3 598.0 C 90.1 571.4, 115.6 512.1, 99.2 477.9 C 82.7 443.6, 20.4 426.6, 12.8 393.5 C 5.2 360.3, 54.0 318.0, 54.0 280.0 C 54.0 242.0, 5.2 199.7, 12.8 166.5 C 20.4 133.4, 82.7 116.4, 99.2 82.1 C 115.6 47.9, 90.1 -11.4, 111.3 -38.0 C 132.5 -64.6, 196.0 -52.8, 225.7 -76.5 C 255.4 -100.2, 258.1 -164.7, 288.7 -179.5 C 319.4 -194.2, 371.5 -156.1, 408.5 -164.6 C 445.6 -173.0, 476.0 -230.0, 510.0 -230.0 Z";

const MOBILE_STARBURST_PATH =
  "M 300.0 6.0 C 320.0 6.0, 335.5 45.5, 357.0 50.4 C 378.4 55.3, 409.5 26.4, 427.6 35.1 C 445.6 43.8, 442.4 86.1, 459.6 99.9 C 476.8 113.6, 517.4 101.1, 529.9 116.7 C 542.3 132.3, 521.1 169.1, 530.6 188.9 C 540.2 208.7, 582.2 215.1, 586.6 234.6 C 591.1 254.1, 556.0 278.0, 556.0 300.0 C 556.0 322.0, 591.1 345.9, 586.6 365.4 C 582.2 384.9, 540.2 391.3, 530.6 411.1 C 521.1 430.9, 542.3 467.7, 529.9 483.3 C 517.4 498.9, 476.8 486.4, 459.6 500.1 C 442.4 513.9, 445.6 556.2, 427.6 564.9 C 409.5 573.6, 378.4 544.7, 357.0 549.6 C 335.5 554.5, 320.0 594.0, 300.0 594.0 C 280.0 594.0, 264.5 554.5, 243.0 549.6 C 221.6 544.7, 190.5 573.6, 172.4 564.9 C 154.4 556.2, 157.6 513.9, 140.4 500.1 C 123.2 486.4, 82.6 498.9, 70.1 483.3 C 57.7 467.7, 78.9 430.9, 69.4 411.1 C 59.8 391.3, 17.8 384.9, 13.4 365.4 C 8.9 345.9, 44.0 322.0, 44.0 300.0 C 44.0 278.0, 8.9 254.1, 13.4 234.6 C 17.8 215.1, 59.8 208.7, 69.4 188.9 C 78.9 169.1, 57.7 132.3, 70.1 116.7 C 82.6 101.1, 123.2 113.6, 140.4 99.9 C 157.6 86.1, 154.4 43.8, 172.4 35.1 C 190.5 26.4, 221.6 55.3, 243.0 50.4 C 264.5 45.5, 280.0 6.0, 300.0 6.0 Z";

export function Hero() {
  const { hero, cac } = organizationInfo;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-cream-100/70 via-cream-50 to-cream-50 pt-10 pb-8 sm:pt-14 sm:pb-10 lg:flex lg:min-h-[550px] lg:items-center lg:py-14"
    >
      {/* Left text column (strictly left of the wavy starburst edge on desktop) */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="lg:w-[41%] lg:pr-4">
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

      {/* Desktop: oversized full-height rotating starburst mask on the right (static photo inside) */}
      <div className="hidden lg:pointer-events-none lg:absolute lg:top-0 lg:right-0 lg:block lg:h-full lg:w-[54%]">
        <svg
          viewBox="0 0 760 560"
          preserveAspectRatio="xMinYMid slice"
          role="img"
          aria-label={hero.image.alt}
          className="h-full w-full drop-shadow-[-12px_0_28px_rgba(61,14,27,0.14)]"
        >
          <defs>
            <mask
              id="hero-starburst-desktop-mask"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="760"
              height="560"
            >
              <g
                className="hero-starburst-rotate"
                style={{ transformOrigin: "510px 280px" }}
              >
                <path d={DESKTOP_STARBURST_PATH} fill="#ffffff" />
              </g>
            </mask>
          </defs>
          <image
            href={hero.image.src}
            x="-20"
            y="0"
            width="780"
            height="560"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#hero-starburst-desktop-mask)"
          />
        </svg>
      </div>

      {/* Mobile & Tablet: stacked full-width shorter rotating starburst below the text */}
      <div className="mt-6 h-[310px] w-full px-3 sm:h-[360px] sm:px-6 md:h-[400px] lg:hidden">
        <svg
          viewBox="0 0 600 600"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={hero.image.alt}
          className="h-full w-full drop-shadow-[0_14px_28px_rgba(61,14,27,0.14)]"
        >
          <defs>
            <mask
              id="hero-starburst-mobile-mask"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="600"
              height="600"
            >
              <g
                className="hero-starburst-rotate"
                style={{ transformOrigin: "300px 300px" }}
              >
                <path d={MOBILE_STARBURST_PATH} fill="#ffffff" />
              </g>
            </mask>
          </defs>
          <image
            href={hero.image.src}
            x="-25"
            y="0"
            width="625"
            height="600"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#hero-starburst-mobile-mask)"
          />
        </svg>
      </div>
    </section>
  );
}
