import Link from "next/link";
import { Utensils, Music, Sparkles, Wine, MapPin, ArrowRight, PhoneCall } from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";
import { getGalleryImages, getLogoSrc } from "@/lib/gallery";
import GalleryGrid from "@/components/GalleryGrid";

export default function HomePage() {
  const galleryImages = getGalleryImages();
  const previewImages = galleryImages.slice(0, 6);
  const logoSrc = getLogoSrc();

  const specialties = [
    {
      icon: Utensils,
      title: "Multi-Cuisine Dining",
      desc: "A diverse menu of freshly prepared multi-cuisine dishes crafted to satisfy every taste and preference.",
      accent: "text-brand-orange",
    },
    {
      icon: Sparkles,
      title: "Rooftop Café Experience",
      desc: "A stylish open-air rooftop ambience at Regent Star Mall, designed for relaxed dining and memorable conversations.",
      accent: "text-brand-magenta",
    },
    {
      icon: Music,
      title: "Weekend DJ Nights",
      desc: `Energetic live music and DJ entertainment ${BUSINESS_INFO.djNightsSchedule} to elevate your weekend evenings.`,
      accent: "text-brand-orange",
    },
    {
      icon: Wine,
      title: "Bar — Coming Soon",
      desc: "Get ready for an exciting upcoming bar experience to complement our food, music, and rooftop vibes.",
      accent: "text-brand-magenta",
    },
  ];

  return (
    <div>
      <section className="relative overflow-hidden border-b border-brand-border bg-brand-black">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-orange/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-10 h-72 w-72 rounded-full bg-brand-magenta/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-orange/40 bg-brand-orange/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-orange">
              <MapPin className="h-3.5 w-3.5" />
              Regent Star Mall (Roof Top) • Uttarpara
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Great Food. <span className="text-brand-orange">Epic Vibes.</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              Welcome to <strong className="text-white">{BUSINESS_INFO.brandName}</strong> (operated
              by <strong className="text-white">{BUSINESS_INFO.legalName}</strong>) — a vibrant
              rooftop café in Uttarpara bringing together multi-cuisine dining, refreshing drinks,
              weekend DJ nights, and unforgettable experiences.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact-us#inquiry-form"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-orange to-brand-magenta px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-orange/25 transition hover:opacity-90"
              >
                <PhoneCall className="h-4 w-4" />
                Reserve / Inquire on WhatsApp
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-card px-6 py-3.5 text-sm font-semibold text-white transition hover:border-brand-orange hover:text-brand-orange"
              >
                Explore Services & Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-md rounded-3xl border border-brand-border bg-brand-surface p-8 text-center shadow-2xl">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`${BUSINESS_INFO.brandName} Rooftop Café Logo`}
                  className="mx-auto h-44 w-auto rounded-2xl object-contain sm:h-52"
                />
              ) : (
                <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-2xl border border-brand-border bg-black font-display text-4xl font-extrabold text-brand-orange">
                  LEVEL 5
                </div>
              )}
              <div className="mt-6 border-t border-brand-border pt-5">
                <p className="font-display text-xl font-bold text-white">
                  {BUSINESS_INFO.brandName}
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest text-brand-orange">
                  A Brand of {BUSINESS_INFO.legalName}
                </p>
                <p className="mt-3 text-sm text-neutral-400">
                  Weekend DJ Nights: {BUSINESS_INFO.djNightsSchedule}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            What We Offer
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Our Signature Experiences
          </h2>
          <p className="mt-3 text-sm text-neutral-400 sm:text-base">
            Whether it is a casual hangout with friends, a special date, or a family celebration,
            every visit is crafted for great company and lasting memories.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-brand-border bg-brand-card p-6 transition hover:border-brand-orange/60"
              >
                <div className="inline-flex rounded-xl border border-brand-border bg-brand-surface p-3">
                  <Icon className={`h-6 w-6 ${item.accent}`} />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-brand-border bg-brand-surface/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-magenta">
                Ambience & Moments
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                Inside {BUSINESS_INFO.brandName}
              </h2>
            </div>
            <Link
              href="/services#gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-orange hover:underline"
            >
              View Full Gallery ({galleryImages.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <GalleryGrid images={previewImages} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-brand-border bg-gradient-to-br from-brand-card via-brand-surface to-brand-black p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl font-bold text-white">
                Plan Your Next Rooftop Hangout in Uttarpara
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                Find us at <strong className="text-white">{BUSINESS_INFO.loungeAddress.short}</strong>
                . Connect with us directly on WhatsApp for table inquiries, weekend DJ nights, or
                group celebrations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-orangeLight"
              >
                Contact & Directions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
