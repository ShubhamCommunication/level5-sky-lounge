"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall } from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/services", label: "Services & Gallery" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-brand-black/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3.5"
          aria-label={`${BUSINESS_INFO.brandName} Home`}
        >
          <div className="overflow-hidden rounded-xl border border-brand-border/80 bg-black p-1 shadow-md transition group-hover:border-brand-orange/70">
            <img
              src="/images/logo.png"
              alt={`${BUSINESS_INFO.brandName} Official Logo`}
              className="h-14 w-auto object-contain sm:h-16 md:h-[70px]"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold tracking-wide text-white sm:text-xl md:text-2xl">
              LEVEL <span className="text-brand-orange">5</span>{" "}
              <span className="hidden text-brand-orange sm:inline">SKY LOUNGE</span>
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-400 sm:text-xs">
              <span className="sm:hidden">Sky Lounge • </span>A Brand of {BUSINESS_INFO.legalName}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-orange/15 text-brand-orange"
                    : "text-neutral-200 hover:bg-white/5 hover:text-brand-orange"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact-us#inquiry-form"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-orange to-brand-magenta px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/20 transition hover:opacity-90"
          >
            <PhoneCall className="h-4 w-4" />
            Book / Inquire
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg border border-brand-border bg-brand-card p-2.5 text-white hover:border-brand-orange lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-brand-border bg-brand-surface px-4 pb-5 pt-3 lg:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col space-y-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-brand-orange/15 text-brand-orange"
                      : "text-neutral-200 hover:bg-white/5 hover:text-brand-orange"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact-us#inquiry-form"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-orange to-brand-magenta px-4 py-3 text-sm font-semibold text-white"
            >
              <PhoneCall className="h-4 w-4" />
              Book / Inquire via WhatsApp
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
