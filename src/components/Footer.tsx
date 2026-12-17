import Link from "next/link";
import { MapPin, Phone, Mail, FileText, Facebook, Instagram } from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";
import { getLogoSrc } from "@/lib/gallery";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const logoSrc = getLogoSrc();

  return (
    <footer className="border-t border-brand-border bg-brand-surface text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              {logoSrc && (
                <img
                  src={logoSrc}
                  alt={`${BUSINESS_INFO.brandName} Logo`}
                  className="h-16 w-auto rounded-lg border border-brand-border bg-black p-1 object-contain"
                />
              )}
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {BUSINESS_INFO.brandName}
                </p>
                <p className="text-xs text-brand-orange">{BUSINESS_INFO.tagline}</p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-neutral-400">
              <strong className="text-white">{BUSINESS_INFO.brandName}</strong> is a rooftop café
              and dining brand operated by{" "}
              <strong className="text-white">{BUSINESS_INFO.legalName}</strong> (a registered{" "}
              {BUSINESS_INFO.constitution} firm).
            </p>

            <div className="rounded-lg border border-brand-border bg-brand-card p-3 text-xs space-y-1">
              <p>
                <span className="text-neutral-400">Legal Business Name:</span>{" "}
                <strong className="text-white">{BUSINESS_INFO.legalName}</strong>
              </p>
              <p className="flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-brand-orange" />
                <span className="text-neutral-400">GSTIN:</span>{" "}
                <strong className="text-white">{BUSINESS_INFO.gstNumber}</strong>
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-brand-orange">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="transition hover:text-brand-orange">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-brand-orange">
                  Our Services & Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="transition hover:text-brand-orange">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition hover:text-brand-orange">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="transition hover:text-brand-orange">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-white">
              Locations
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <div>
                  <p className="font-semibold text-white">
                    {BUSINESS_INFO.loungeAddress.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-neutral-400">
                    {BUSINESS_INFO.loungeAddress.full}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-magenta" />
                <div>
                  <p className="font-semibold text-white">
                    {BUSINESS_INFO.principalAddress.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-neutral-400">
                    {BUSINESS_INFO.principalAddress.full}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-white">
              Contact & Social
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-orange" />
                <div>
                  <p className="text-xs text-neutral-400">Official Contact Number</p>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/\s+/g, "")}`}
                    className="font-semibold text-white hover:text-brand-orange"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <div>
                  <p className="text-xs text-neutral-400">Business Email Address</p>
                  <span className="break-all text-xs font-medium text-neutral-200">
                    {BUSINESS_INFO.email}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Follow Us
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={BUSINESS_INFO.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Level 5 Sky Lounge Facebook"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-card px-3 py-2 text-xs font-medium text-white transition hover:border-brand-orange hover:text-brand-orange"
                  >
                    <Facebook className="h-4 w-4" />
                    Facebook
                  </a>
                  <a
                    href={BUSINESS_INFO.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Level 5 Sky Lounge Instagram"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-card px-3 py-2 text-xs font-medium text-white transition hover:border-brand-magenta hover:text-brand-magenta"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-brand-border pt-6 text-center text-xs text-neutral-400 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>
            Copyright &copy; {currentYear} {BUSINESS_INFO.brandName} - A Brand of{" "}
            {BUSINESS_INFO.legalName}. All rights reserved.
          </p>
          <div className="mt-2 flex justify-center gap-4 sm:mt-0">
            <Link href="/privacy-policy" className="hover:text-brand-orange">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-brand-orange">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
