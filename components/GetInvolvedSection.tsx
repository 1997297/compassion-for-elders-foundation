"use client";

import Link from "next/link";
import {
  ArrowRight,
  Gift,
  HandHeart,
  Handshake,
  HeartHandshake,
} from "lucide-react";
import { organizationInfo } from "@/data/organization";

const actionIcons = {
  volunteer: HandHeart,
  partner: Handshake,
  support: HeartHandshake,
  donate: Gift,
} as const;

const cardButtonClassName =
  "mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-cream-50 px-[clamp(0.75rem,0.5rem+1.2vw,1.25rem)] py-[clamp(0.5rem,0.45rem+0.25vw,0.625rem)] text-[clamp(0.8125rem,0.75rem+0.3vw,0.875rem)] font-semibold text-wine-950 transition-colors hover:bg-cream-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream-50";

export function GetInvolvedSection() {
  const { getInvolved, contact } = organizationInfo;

  const handleActionSelect = (subject: string) => {
    window.dispatchEvent(
      new CustomEvent("cfe:select-subject", { detail: { subject } })
    );
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="get-involved" className="bg-white py-16 sm:py-20 lg:py-24">
      <div data-reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-wine-900 px-6 py-12 text-cream-50 shadow-lg sm:px-10 sm:py-14 lg:px-14">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {getInvolved.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream-100">
              {getInvolved.description}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {getInvolved.actions.map((action) => {
              const Icon =
                actionIcons[action.id as keyof typeof actionIcons] ??
                HeartHandshake;
              const routeHref =
                "href" in action && typeof action.href === "string"
                  ? action.href
                  : null;

              return (
                <article
                  key={action.id}
                  className="relative flex flex-col gap-6 rounded-2xl border border-wine-700/80 bg-wine-950/45 p-6 motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 hover:border-gold-300/60 hover:bg-wine-950/65"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-wine-800 text-gold-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-white">
                      {action.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream-200">
                      {action.description}
                    </p>
                  </div>

                  {routeHref ? (
                    <Link
                      href={routeHref}
                      className={`${cardButtonClassName} after:absolute after:inset-0 after:rounded-2xl`}
                    >
                      <span>{action.buttonLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        if ("subjectPrefill" in action && action.subjectPrefill) {
                          handleActionSelect(action.subjectPrefill);
                        }
                      }}
                      className={cardButtonClassName}
                    >
                      <span>{action.buttonLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </article>
              );
            })}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-cream-100">
            Reach us directly by phone at{" "}
            <a
              href={contact.details.phoneHref}
              className="font-semibold text-white underline decoration-gold-500/70 underline-offset-4 hover:text-cream-200"
            >
              {contact.details.phoneDisplay}
            </a>{" "}
            or email{" "}
            <a
              href={contact.details.emailHref}
              className="font-semibold text-white underline decoration-gold-500/70 underline-offset-4 hover:text-cream-200"
            >
              {contact.details.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
