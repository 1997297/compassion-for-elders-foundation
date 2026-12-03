"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { organizationInfo } from "@/data/organization";

const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "About Us", href: "/about" },
  { label: "Our Activities", href: "/#activities" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Get Involved", href: "/#get-involved" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const normalizedPath =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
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
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-wine-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream-50 focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Organization logo and wordmark */}
        <Link
          href="/#top"
          className="group flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine-900"
        >
          <img
            src="/images/brand/site-logo.webp"
            alt=""
            width={44}
            height={44}
            className="h-10 w-10 shrink-0 rounded-full object-cover transition-transform group-hover:scale-[1.03] sm:h-11 sm:w-11"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-[clamp(0.875rem,0.72rem+0.65vw,1.125rem)] font-semibold tracking-tight text-wine-950">
              {organizationInfo.shortName}
            </span>
            <span className="font-serif text-xs font-medium tracking-wide text-wine-800 sm:text-sm">
              Foundation
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive =
                !item.href.startsWith("/#") && normalizedPath === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900 ${
                      isActive
                        ? "bg-wine-100 font-semibold text-wine-950"
                        : "font-medium text-charcoal-700 hover:bg-cream-100 hover:text-wine-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/#get-involved"
            className="ml-3 inline-flex items-center justify-center rounded-full bg-wine-900 px-5 py-2.5 text-sm font-semibold text-cream-50 shadow-xs transition-colors hover:bg-wine-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
          >
            Support Us
          </Link>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/#get-involved"
            className="hidden rounded-full bg-wine-900 px-4 py-2 text-xs font-semibold text-cream-50 transition-colors hover:bg-wine-800 sm:inline-flex"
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
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-cream-300 bg-white px-3 text-wine-950 transition-colors hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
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
                <img
                  src="/images/brand/site-logo.webp"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                />
                <div className="leading-tight">
                  <p className="font-serif text-base font-semibold text-wine-950">
                    {organizationInfo.shortName}
                  </p>
                  <p className="font-serif text-xs font-medium text-wine-800">
                    Foundation
                  </p>
                </div>
              </div>
              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-cream-300 bg-white text-wine-950 transition-colors hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6">
              <ul className="space-y-1.5">
                {navLinks.map((item) => {
                  const isActive =
                    !item.href.startsWith("/#") && normalizedPath === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeDrawer}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex min-h-12 items-center rounded-xl px-4 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900 ${
                          isActive
                            ? "bg-wine-100 font-semibold text-wine-950"
                            : "font-medium text-charcoal-900 hover:bg-cream-100 hover:text-wine-900"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="mt-8 border-t border-cream-200 pt-6">
            <Link
              href="/#get-involved"
              onClick={closeDrawer}
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-wine-900 px-5 py-3 text-base font-semibold text-cream-50 transition-colors hover:bg-wine-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-900"
            >
              Support Us
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
