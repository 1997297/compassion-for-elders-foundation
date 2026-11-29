import { Compass, Eye } from "lucide-react";
import { organizationInfo } from "@/data/organization";

export function MissionVisionSection() {
  const { missionVision } = organizationInfo;

  return (
    <section id="mission-vision" className="bg-cream-100/70 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            {missionVision.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-forest-950 sm:text-3xl lg:text-4xl">
            {missionVision.heading}
          </h2>
          <p className="mt-3 inline-block rounded-full border border-cream-300 bg-white px-3.5 py-1 text-xs text-charcoal-600">
            {missionVision.statusNote}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          {/* Mission Card */}
          <article className="flex flex-col justify-between rounded-2xl bg-forest-900 p-8 text-cream-50 shadow-md sm:p-10">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forest-800 text-gold-500">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-white">
                {missionVision.mission.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-cream-100 sm:text-lg">
                &ldquo;{missionVision.mission.statement}&rdquo;
              </p>
            </div>
            <p className="mt-6 border-t border-forest-800 pt-4 text-xs tracking-wide text-cream-200/80 uppercase">
              Proposed Mission Statement
            </p>
          </article>

          {/* Vision Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-cream-300 bg-white p-8 text-charcoal-900 shadow-sm sm:p-10">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-forest-950">
                {missionVision.vision.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-charcoal-700 sm:text-lg">
                &ldquo;{missionVision.vision.statement}&rdquo;
              </p>
            </div>
            <p className="mt-6 border-t border-cream-200 pt-4 text-xs tracking-wide text-charcoal-600 uppercase">
              Proposed Vision Statement
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
