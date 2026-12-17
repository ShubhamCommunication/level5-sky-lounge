"use client";

import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { GalleryImage } from "@/lib/gallery";

interface GalleryGridProps {
  images: GalleryImage[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") setSelectedIndex((prev) => (prev! + 1) % images.length);
      if (e.key === "ArrowLeft")
        setSelectedIndex((prev) => (prev! - 1 + images.length) % images.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, images.length]);

  if (images.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-brand-border bg-brand-card/60 p-10 text-center">
        <p className="font-display text-lg font-semibold text-white">
          Lounge Photo Gallery Coming Soon
        </p>
        <p className="mt-2 text-sm text-neutral-400">
          Visit us at Regent Star Mall, Uttarpara to experience our rooftop ambience, multi-cuisine
          dishes, and weekend DJ nights.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-border bg-brand-card text-left transition hover:border-brand-orange/70"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 transition group-hover:opacity-95" />
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-4">
              <span className="text-sm font-medium text-white">{img.title}</span>
              <span className="rounded-full bg-black/60 p-1.5 text-brand-orange">
                <Expand className="h-4 w-4" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Image Preview"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute right-4 top-4 rounded-full border border-brand-border bg-brand-card p-2.5 text-white hover:border-brand-orange hover:text-brand-orange"
            aria-label="Close image preview"
          >
            <X className="h-6 w-6" />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
              }
              className="absolute left-3 rounded-full border border-brand-border bg-brand-card p-2.5 text-white hover:border-brand-orange md:left-6"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          <div className="max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl border border-brand-border bg-brand-surface">
            <img
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
              className="max-h-[78vh] w-auto object-contain"
            />
            <div className="border-t border-brand-border px-4 py-3 text-center text-sm text-neutral-200">
              {images[selectedIndex].title} ({selectedIndex + 1} / {images.length})
            </div>
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={() => setSelectedIndex((selectedIndex + 1) % images.length)}
              className="absolute right-3 rounded-full border border-brand-border bg-brand-card p-2.5 text-white hover:border-brand-orange md:right-6"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
