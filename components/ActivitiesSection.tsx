import { HeartHandshake, ShieldCheck, Stethoscope, Users } from "lucide-react";
import { organizationInfo } from "@/data/organization";

const iconMap = {
  "heart-handshake": HeartHandshake,
  users: Users,
  stethoscope: Stethoscope,
  "shield-check": ShieldCheck,
} as const;

export function ActivitiesSection() {
  const { activities } = organizationInfo;

  return (
    <section id="activities" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            {activities.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-forest-950 sm:text-3xl lg:text-4xl">
            {activities.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-700">
            {activities.intro}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {activities.items.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-cream-200 bg-cream-50/80 p-6 transition-colors hover:border-forest-800/30 hover:bg-cream-50"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-900">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-forest-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-700">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
