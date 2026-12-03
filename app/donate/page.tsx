import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { organizationInfo } from "@/data/organization";
import { DonateAccountCards } from "@/components/DonateAccountCards";

export const metadata: Metadata = {
  title: `Donate | ${organizationInfo.name}`,
  description:
    "Support Compassion for Elders Foundation with a Naira or Dollar donation to help provide care, comfort, and dignity for older adults.",
};

export default function DonatePage() {
  const { donate, contact } = organizationInfo;
  const { details } = contact;

  return (
    <section className="bg-cream-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-cream-300 bg-white px-4 py-2 text-sm font-medium text-wine-950 transition-colors hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>

        <div className="mt-8 max-w-2xl">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-wine-950 sm:text-4xl lg:text-5xl">
            {donate.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal-700 sm:text-lg">
            {donate.description}
          </p>
        </div>

        <div className="mt-10">
          <DonateAccountCards />
        </div>

        <div className="mt-10 rounded-2xl border border-cream-200 bg-white p-6 text-center shadow-xs sm:p-8">
          <p className="text-base font-medium text-wine-950">
            {donate.thankYouNote}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
            To confirm your donation or ask any questions, please contact{" "}
            <a
              href={details.emailHref}
              className="font-semibold text-wine-900 underline underline-offset-4 hover:text-wine-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
            >
              {details.email}
            </a>{" "}
            or call{" "}
            <a
              href={details.phoneHref}
              className="font-semibold text-wine-900 underline underline-offset-4 hover:text-wine-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
            >
              {details.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
