"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { organizationInfo } from "@/data/organization";

const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "About Us", href: "/#about" },
  { label: "Our Activities", href: "/#activities" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Get Involved", href: "/#get-involved" },
  { label: "Contact", href: "/#contact" },
];

function CfeBadge({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="14" fill="#1B4332" />
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="11"
        fill="none"
        stroke="#C48B3C"
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="22"
        fontWeight="700"
        letterSpacing="1"
        fill="#F5EFE6"
      >
        CFE
      </text>
    </svg>
  );
}

export function Navbar() {
  const drawerRef = useRef<HTMLDialogElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setIsDrawerOpen(false);
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setIsDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog || !dialog.open) return;
    dialog.close();
    setIsDrawerOpen(false);
    openBtnRef.current?.focus();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200/90 bg-cream-50/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-forest-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream-50 focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Typographic wordmark with temporary CFE badge until official logo is provided */}
        <Link
          href="/#top"
          className="group flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-900"
        >
          <CfeBadge className="h-10 w-10 shrink-0 transition-transform group-hover:scale-[1.03] sm:h-11 sm:w-11" />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base font-semibold tracking-tight text-forest-950 sm:text-lg">
              {organizationInfo.shortName}
            </span>
            <span className="font-serif text-xs font-medium tracking-wide text-forest-800 sm:text-sm">
              Foundation
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-charcoal-700 transition-colors hover:bg-cream-100 hover:text-forest-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/#get-involved"
            className="ml-3 inline-flex items-center justify-center rounded-full bg-forest-900 px-5 py-2.5 text-sm font-semibold text-cream-50 shadow-xs transition-colors hover:bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
          >
            Support Us
          </Link>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/#get-involved"
            className="hidden rounded-full bg-forest-900 px-4 py-2 text-xs font-semibold text-cream-50 transition-colors hover:bg-forest-800 sm:inline-flex"
          >
            Support Us
          </Link>
          <button
            ref={openBtnRef}
            type="button"
            onClick={openDrawer}
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-cream-300 bg-white px-3 text-forest-950 transition-colors hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
            <span className="ml-2 text-sm font-medium">Menu</span>
          </button>
        </div>
      </div>

      {/* Native top-layer modal drawer for mobile navigation */}
      <dialog
        ref={drawerRef}
        id="mobile-navigation-drawer"
        aria-label="Mobile navigation"
        className="mobile-drawer"
        onClick={(event) => {
          if (event.target === drawerRef.current) {
            closeDrawer();
          }
        }}
      >
        <div className="mobile-drawer-panel flex flex-col justify-between bg-cream-50 p-6 shadow-2xl">
          <div>
            <div className="flex items-center justify-between border-b border-cream-200 pb-4">
              <div className="flex items-center gap-3">
                <CfeBadge className="h-9 w-9 shrink-0" />
                <div className="leading-tight">
                  <p className="font-serif text-base font-semibold text-forest-950">
                    {organizationInfo.shortName}
                  </p>
                  <p className="font-serif text-xs font-medium text-forest-800">
                    Foundation
                  </p>
                </div>
              </div>
              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-cream-300 bg-white text-forest-950 transition-colors hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6">
              <ul className="space-y-1.5">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      className="flex min-h-12 items-center rounded-xl px-4 text-base font-medium text-charcoal-900 transition-colors hover:bg-cream-100 hover:text-forest-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-8 border-t border-cream-200 pt-6">
            <Link
              href="/#get-involved"
              onClick={closeDrawer}
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-forest-900 px-5 py-3 text-base font-semibold text-cream-50 transition-colors hover:bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
            >
              Support Us
            </Link>
            <p className="mt-3 text-center text-xs text-charcoal-600">
              {organizationInfo.cac.authority}
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
