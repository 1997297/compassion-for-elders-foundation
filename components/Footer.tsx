import Link from "next/link";
import { organizationInfo } from "@/data/organization";

const footerLinks = [
  { label: "Home", href: "/#top" },
  { label: "About Us", href: "/#about" },
  { label: "Our Activities", href: "/#activities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Get Involved", href: "/#get-involved" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  const { name, cac, contact } = organizationInfo;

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
            <p className="mt-4 text-xs font-medium text-gold-500">
              Registered with {cac.authority} &bull; CAC Reg. No. {cac.number}
            </p>
            <p className="mt-1 text-xs text-cream-200/80">
              Registration Date: {cac.registrationDate}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-widest text-gold-500 uppercase">
              Navigation
            </h2>
            <nav aria-label="Footer" className="mt-4">
              <ul className="space-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream-100 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream-50"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-widest text-gold-500 uppercase">
              Contact &amp; Socials
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200">
              <li>Phone: {contact.placeholders.phone}</li>
              <li>Email: {contact.placeholders.email}</li>
              <li>Address: {contact.placeholders.address}</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {contact.placeholders.socials.map((social) => (
                <span
                  key={social.name}
                  className="inline-flex rounded-full border border-wine-800 bg-wine-900 px-3 py-1 text-xs text-cream-200"
                >
                  {social.name} (Pending)
                </span>
              ))}
            </div>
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
