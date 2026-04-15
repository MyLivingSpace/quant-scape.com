"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  galleryImages,
  galleryCategories,
  type GalleryCategory,
  type GalleryImage,
} from "@/data/site-content";
import SectionHeading from "@/components/section-heading";
import ContactCta from "@/components/contact-cta";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  const filtered =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <>
      {/* Page header */}
      <section className="bg-[#0A0E17] pt-32 pb-8 sm:pt-40 sm:pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Gallery"
            title="From the Field"
            description="Real operations. Real equipment. Real facilities. A look inside the work we do across North America every day."
            align="left"
          />
        </div>
      </section>

      {/* Filter tabs */}
      <section className="bg-[#0A0E17] pb-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-2">
            {galleryCategories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  "rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200",
                  activeCategory === cat.value
                    ? "bg-cyan-500 text-gray-950"
                    : "border border-gray-800 bg-gray-900/30 text-gray-400 hover:border-gray-700 hover:text-gray-200"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry-style grid */}
      <section className="bg-[#0A0E17] pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {filtered.map((image) => (
              <button
                key={image.id}
                onClick={() => setLightboxImage(image)}
                className="group relative mb-4 block w-full overflow-hidden rounded-lg border border-gray-800/60 bg-gray-900/30 transition-all duration-300 hover:border-cyan-500/30 break-inside-avoid cursor-pointer text-left"
              >
                {/* Image container with aspect ratio */}
                <div
                  className={cn(
                    "relative w-full bg-gray-800/50",
                    image.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Caption */}
                <div className="p-4">
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {image.caption}
                  </p>
                  <span className="mt-2 inline-flex items-center rounded bg-gray-800/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gray-500 font-mono">
                    {galleryCategories.find((c) => c.value === image.category)?.label}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              No images in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/90 backdrop-blur-sm p-6"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-100 transition-colors z-10"
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>

          <div
            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full flex-1 min-h-0">
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                width={1600}
                height={1200}
                className="rounded-lg object-contain w-full max-h-[75vh]"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-300">{lightboxImage.caption}</p>
              <span className="mt-2 inline-flex items-center rounded bg-gray-800/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gray-500 font-mono">
                {galleryCategories.find((c) => c.value === lightboxImage.category)?.label}
              </span>
            </div>
          </div>
        </div>
      )}

      <ContactCta />
    </>
  );
}
