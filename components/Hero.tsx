import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { organizationInfo } from "@/data/organization";

const DESKTOP_STARBURST_PATH =
  "M 440.0 -160.0 C 470.0 -160.0, 493.6 -107.8, 526.8 -100.2 C 559.9 -92.7, 603.9 -129.4, 630.9 -116.4 C 657.9 -103.4, 656.6 -46.1, 683.2 -24.9 C 709.7 -3.7, 765.3 -17.8, 784.0 5.7 C 802.7 29.1, 776.6 80.2, 791.4 110.8 C 806.1 141.4, 862.3 152.8, 869.0 182.1 C 875.6 211.3, 830.0 246.0, 830.0 280.0 C 830.0 314.0, 875.6 348.7, 869.0 377.9 C 862.3 407.2, 806.1 418.6, 791.4 449.2 C 776.6 479.8, 802.7 530.9, 784.0 554.3 C 765.3 577.8, 709.7 563.7, 683.2 584.9 C 656.6 606.1, 657.9 663.4, 630.9 676.4 C 603.9 689.4, 559.9 652.7, 526.8 660.2 C 493.6 667.8, 470.0 720.0, 440.0 720.0 C 410.0 720.0, 386.4 667.8, 353.2 660.2 C 320.1 652.7, 276.1 689.4, 249.1 676.4 C 222.1 663.4, 223.4 606.1, 196.8 584.9 C 170.3 563.7, 114.7 577.8, 96.0 554.3 C 77.3 530.9, 103.4 479.8, 88.6 449.2 C 73.9 418.6, 17.7 407.2, 11.0 377.9 C 4.4 348.7, 50.0 314.0, 50.0 280.0 C 50.0 246.0, 4.4 211.3, 11.0 182.1 C 17.7 152.8, 73.9 141.4, 88.6 110.8 C 103.4 80.2, 77.3 29.1, 96.0 5.7 C 114.7 -17.8, 170.3 -3.7, 196.8 -24.9 C 223.4 -46.1, 222.1 -103.4, 249.1 -116.4 C 276.1 -129.4, 320.1 -92.7, 353.2 -100.2 C 386.4 -107.8, 410.0 -160.0, 440.0 -160.0 Z";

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
        <div className="lg:w-[47%] lg:pr-6">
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
      <div className="hidden lg:pointer-events-none lg:absolute lg:top-0 lg:right-0 lg:block lg:h-full lg:w-[46%]">
        <svg
          viewBox="0 0 640 560"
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
              width="640"
              height="560"
            >
              <g
                className="hero-starburst-rotate"
                style={{ transformOrigin: "440px 280px" }}
              >
                <path d={DESKTOP_STARBURST_PATH} fill="#ffffff" />
              </g>
            </mask>
          </defs>
          <image
            href={hero.image.src}
            x="-20"
            y="0"
            width="660"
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
