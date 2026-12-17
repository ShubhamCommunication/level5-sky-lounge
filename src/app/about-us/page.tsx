import type { Metadata } from "next";
import Link from "next/link";
import { Building2, HeartHandshake, Target, Sparkles, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${BUSINESS_INFO.brandName}, operated by ${BUSINESS_INFO.legalName} (Partnership), our rooftop café vision, multi-cuisine dining, and weekend entertainment in Uttarpara.`,
};

export default function AboutUsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">About Us</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-white sm:text-5xl">
          Where Great Food Meets <span className="text-brand-orange">Epic Vibes</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
          <strong className="text-white">{BUSINESS_INFO.brandName}</strong> is a vibrant and stylish
          rooftop café located at Regent Star Mall, Uttarpara, West Bengal. It is operated under the
          registered legal business entity{" "}
          <strong className="text-white">{BUSINESS_INFO.legalName}</strong> (a{" "}
          {BUSINESS_INFO.constitution} firm registered under GSTIN {BUSINESS_INFO.gstNumber}).
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-brand-border bg-brand-card p-7">
          <div className="inline-flex rounded-xl bg-brand-orange/15 p-3 text-brand-orange">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-white">Our Story & Concept</h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            Designed to bring together great food, refreshing drinks, energetic music, and
            unforgettable experiences, {BUSINESS_INFO.brandName} offers a welcoming rooftop setting
            for casual outings with friends, special dates, family get-togethers, and celebrations.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            Beyond our diverse multi-cuisine menu, we elevate nightlife and weekend leisure with
            exciting DJ Nights every Friday, Saturday, and Sunday — plus an upcoming bar currently
            on the way.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-card p-7">
          <div className="inline-flex rounded-xl bg-brand-magenta/15 p-3 text-brand-magenta">
            <Building2 className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-white">
            Legal & Brand Identity
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            For complete transparency with our guests and partners:
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
            <li>
              <strong className="text-white">Brand Name:</strong> {BUSINESS_INFO.brandName}
            </li>
            <li>
              <strong className="text-white">Registered Legal Name:</strong>{" "}
              {BUSINESS_INFO.legalName}
            </li>
            <li>
              <strong className="text-white">Constitution:</strong> {BUSINESS_INFO.constitution}
            </li>
            <li>
              <strong className="text-white">GST Registration Number:</strong>{" "}
              {BUSINESS_INFO.gstNumber}
            </li>
            <li>
              <strong className="text-white">Lounge Location:</strong>{" "}
              {BUSINESS_INFO.loungeAddress.short}
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-brand-border bg-brand-surface p-7">
          <div className="inline-flex rounded-xl bg-brand-orange/15 p-3 text-brand-orange">
            <Target className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-white">Our Vision</h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            To become one of the most preferred rooftop café and lounge destinations in Uttarpara,
            offering exceptional dining, entertainment, and memorable experiences through great food,
            music, and hospitality.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-surface p-7">
          <div className="inline-flex rounded-xl bg-brand-magenta/15 p-3 text-brand-magenta">
            <HeartHandshake className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-white">Our Brand Promise</h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">
            We believe that great food tastes even better when paired with great music, a wonderful
            ambience, and the right company. At {BUSINESS_INFO.brandName}, we strive to make every
            moment enjoyable and every experience memorable.
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-brand-border bg-brand-card p-8">
        <h2 className="font-display text-2xl font-bold text-white">
          Why Guests Choose {BUSINESS_INFO.brandName}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Diverse Multi-Cuisine Dining options for varied tastes",
            "Scenic Rooftop Café setting at Regent Star Mall, Uttarpara",
            "Weekend DJ Nights every Friday, Saturday & Sunday",
            "Ideal venue for friends, couples, and group celebrations",
            "Refreshing beverages with an exciting Bar coming soon",
            "Warm hospitality focused on creating lasting memories",
          ].map((point) => (
            <div
              key={point}
              className="rounded-xl border border-brand-border bg-brand-surface p-4 text-sm text-neutral-200"
            >
              <span className="mr-2 font-bold text-brand-orange">•</span>
              {point}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-orangeLight"
          >
            Get in Touch With Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
