"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { organizationInfo } from "@/data/organization";

const footerLinks = [
  { label: "Home", href: "/#top" },
  { label: "About Us", href: "/about" },
  { label: "Our Activities", href: "/#activities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Get Involved", href: "/#get-involved" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  const pathname = usePathname();
  const normalizedPath =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const { name, cac, contact } = organizationInfo;
  const { details } = contact;

  return (
    <footer className="bg-wine-950 text-cream-100">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/brand/site-logo.webp"
                alt={`${name} logo`}
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-full object-cover"
              />
              <p className="font-serif text-xl font-semibold text-white">
                {name}
              </p>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream-200">
              A registered Nigerian non-governmental organization committed to
              promoting kindness, dignity, care and community support for older
              people.
            </p>
            <p className="mt-4 text-xs font-medium text-gold-300">
              Registered with {cac.authority} &bull; CAC Reg. No. {cac.number}
            </p>
            <p className="mt-1 text-xs text-cream-200/80">
              Registration Date: {cac.registrationDate}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-widest text-gold-300 uppercase">
              Navigation
            </h2>
            <nav aria-label="Footer" className="mt-4">
              <ul className="space-y-2.5">
                {footerLinks.map((link) => {
                  const isActive =
                    !link.href.startsWith("/#") && normalizedPath === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream-50 ${
                          isActive
                            ? "font-semibold text-gold-300 underline decoration-gold-300 underline-offset-4"
                            : "text-cream-100 hover:text-white hover:underline"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-widest text-gold-300 uppercase">
              Contact Information
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200">
              <li>
                Phone:{" "}
                <a
                  href={details.phoneHref}
                  className="text-cream-100 underline decoration-gold-300/60 underline-offset-4 hover:text-white"
                >
                  {details.phoneDisplay}
                </a>
              </li>
              <li className="break-words">
                Email:{" "}
                <a
                  href={details.emailHref}
                  className="text-cream-100 underline decoration-gold-300/60 underline-offset-4 hover:text-white"
                >
                  {details.email}
                </a>
              </li>
              <li>
                Address:{" "}
                <a
                  href={details.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream-100 underline decoration-gold-300/60 underline-offset-4 hover:text-white"
                >
                  {details.address}
                </a>
              </li>
              <li>
                Website:{" "}
                <a
                  href={details.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream-100 underline decoration-gold-300/60 underline-offset-4 hover:text-white"
                >
                  {details.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-wine-800 pt-6 text-xs text-cream-200/80 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {name}. All rights reserved.
          </p>
          <p>CAC Registration Number: {cac.number}</p>
        </div>
      </div>
    </footer>
  );
}
