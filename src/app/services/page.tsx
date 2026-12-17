import type { Metadata } from "next";
import Link from "next/link";
import { Utensils, CloudSun, Music, Wine, PartyPopper, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";
import { getGalleryImages } from "@/lib/gallery";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Our Services & Gallery",
  description: `Explore multi-cuisine dining, rooftop café seating, weekend DJ nights, celebrations, and photo gallery at ${BUSINESS_INFO.brandName}, Uttarpara.`,
};

export default function ServicesPage() {
  const images = getGalleryImages();

  const services = [
    {
      icon: Utensils,
      title: "Multi-Cuisine Dining",
      status: "Available",
      description:
        "Enjoy a rich variety of flavours and freshly prepared multi-cuisine dishes suited for casual bites, hearty dinners, and group sharing.",
    },
    {
      icon: CloudSun,
      title: "Rooftop Café Experience",
      status: "Available",
      description:
        "Dine under the sky in a vibrant rooftop café atmosphere located on the roof top of Regent Star Mall, Uttarpara.",
    },
    {
      icon: Music,
      title: "Weekend DJ Nights",
      status: BUSINESS_INFO.djNightsSchedule,
      description:
        "Experience energetic music and lively nightlife every Friday, Saturday, and Sunday with great vibes and company.",
    },
    {
      icon: PartyPopper,
      title: "Hangouts & Special Occasions",
      status: "Available",
      description:
        "An ideal hangout destination for friends, couples, birthday gatherings, family get-togethers, and special celebrations.",
    },
    {
      icon: Wine,
      title: "Bar Experience",
      status: "Coming Soon",
      description:
        "We are preparing to introduce a dedicated bar experience soon to pair even better with our rooftop evenings.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
          Experiences & Offerings
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-white sm:text-5xl">
          Our Services & Rooftop Gallery
        </h1>
        <p className="mt-4 text-base text-neutral-300">
          Discover what makes <strong className="text-white">{BUSINESS_INFO.brandName}</strong>{" "}
          (operated by {BUSINESS_INFO.legalName}) a standout destination for food, music, and
          unforgettable rooftop moments in Uttarpara.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          const isComingSoon = service.status === "Coming Soon";
          return (
            <div
              key={service.title}
              className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-card p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex rounded-xl bg-brand-orange/15 p-3 text-brand-orange">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      isComingSoon
                        ? "border border-brand-magenta/50 bg-brand-magenta/15 text-brand-magenta"
                        : "border border-brand-orange/40 bg-brand-orange/10 text-brand-orange"
                    }`}
                  >
                    {service.status}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-white">{service.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  {service.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <section id="gallery" className="mt-16 border-t border-brand-border pt-14">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-magenta">
              Photo Gallery
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              {BUSINESS_INFO.brandName} Showcase
            </h2>
            <p className="mt-1 text-sm text-neutral-400">
              Click any photo to view it in full screen.
            </p>
          </div>
          <Link
            href="/contact-us#inquiry-form"
            className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-orangeLight"
          >
            Book a Table
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <GalleryGrid images={images} />
      </section>
    </div>
  );
}
