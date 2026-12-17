import type { Metadata } from "next";
import { MapPin, Phone, Mail, Building2, FileText, ExternalLink, Clock } from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";
import WhatsAppForm from "@/components/WhatsAppForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${BUSINESS_INFO.brandName} (${BUSINESS_INFO.legalName}). Find our GST-registered addresses in Kolkata and Regent Star Mall, Uttarpara, official contact number ${BUSINESS_INFO.phoneDisplay}, and WhatsApp inquiry form.`,
};

export default function ContactUsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">Contact Us</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-white sm:text-5xl">
          Connect With {BUSINESS_INFO.brandName}
        </h1>
        <p className="mt-4 text-base text-neutral-300">
          Reach out for table reservations, weekend DJ night inquiries, or celebration bookings.
          All legal and address details below match our official GST registration records.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-brand-border bg-brand-card p-6 space-y-5">
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">
                  Legal Business Name & Brand
                </p>
                <p className="mt-0.5 font-semibold text-white">
                  Legal Name: {BUSINESS_INFO.legalName} ({BUSINESS_INFO.constitution})
                </p>
                <p className="text-sm text-neutral-300">Brand Name: {BUSINESS_INFO.brandName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">
                  GST Registration Number
                </p>
                <p className="mt-0.5 font-semibold text-white">{BUSINESS_INFO.gstNumber}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">
                  Official Contact Number
                </p>
                <a
                  href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/\s+/g, "")}`}
                  className="mt-0.5 block font-semibold text-white hover:text-brand-orange"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">
                  Business Email Address
                </p>
                <p className="mt-0.5 break-all text-sm font-medium text-neutral-200">
                  {BUSINESS_INFO.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-magenta" />
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">
                  Weekend DJ Nights & Timings
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  DJ Nights: {BUSINESS_INFO.djNightsSchedule}
                </p>
                <p className="text-xs text-neutral-400">{BUSINESS_INFO.operatingHoursNote}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-brand-border bg-brand-card p-6 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
              <div>
                <p className="font-semibold text-white">{BUSINESS_INFO.loungeAddress.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-neutral-300">
                  {BUSINESS_INFO.loungeAddress.full}
                </p>
                <a
                  href={BUSINESS_INFO.loungeAddress.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange hover:underline"
                >
                  View Lounge on Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="border-t border-brand-border pt-4 flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-magenta" />
              <div>
                <p className="font-semibold text-white">{BUSINESS_INFO.principalAddress.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-neutral-300">
                  {BUSINESS_INFO.principalAddress.full}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <WhatsAppForm />
        </div>
      </div>
    </div>
  );
}
