"use client";

import { ArrowRight, HandHeart, Handshake, HeartHandshake } from "lucide-react";
import { organizationInfo } from "@/data/organization";

const actionIcons = {
  volunteer: HandHeart,
  partner: Handshake,
  support: HeartHandshake,
} as const;

export function GetInvolvedSection() {
  const { getInvolved } = organizationInfo;

  const handleActionSelect = (subject: string) => {
    window.dispatchEvent(
      new CustomEvent("cfe:select-subject", { detail: { subject } })
    );
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="get-involved" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-forest-900 px-6 py-12 text-cream-50 shadow-lg sm:px-10 sm:py-14 lg:px-14">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-widest text-gold-500 uppercase">
              {getInvolved.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {getInvolved.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream-100">
              {getInvolved.description}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {getInvolved.actions.map((action) => {
              const Icon =
                actionIcons[action.id as keyof typeof actionIcons] ??
                HeartHandshake;
              return (
                <article
                  key={action.id}
                  className="flex flex-col justify-between rounded-2xl border border-forest-700/80 bg-forest-950/45 p-6"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 text-gold-500">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-white">
                      {action.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream-200">
                      {action.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        handleActionSelect(action.subjectPrefill);
                      }}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-cream-50 px-5 py-2.5 text-sm font-semibold text-forest-950 transition-colors hover:bg-cream-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream-50"
                    >
                      <span>{action.buttonLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-cream-200/90">
            {getInvolved.notice}
          </p>
        </div>
      </div>
    </section>
  );
}
