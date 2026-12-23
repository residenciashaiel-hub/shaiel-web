"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { GALLERY_PHOTOS, SITE_CONFIG, type GalleryPhoto } from "@/data/site";

type FilterCategory = "Todas" | GalleryPhoto["category"];

const CATEGORIES: FilterCategory[] = ["Todas", "Exterior", "Interiores", "Patio verde"];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("Todas");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const filteredPhotos =
    activeCategory === "Todas"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);

  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null && !videoOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
        setVideoOpen(false);
      } else if (selectedIndex !== null && event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (selectedIndex !== null && event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, videoOpen, filteredPhotos.length]);

  return (
    <section
      id="instalaciones"
      className="scroll-mt-20 bg-surface-warm/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-navy uppercase shadow-2xs">
              Nuestras instalaciones
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              Conocé los espacios reales de Shaiel
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Ambientes luminosos, cálidos y un patio con césped natural pensado para
              disfrutar el aire libre con tranquilidad.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="inline-flex items-center justify-center gap-2.5 self-start rounded-full border border-brand-navy/20 bg-white px-5 py-3 text-sm font-semibold text-brand-navy shadow-xs transition-all hover:border-brand-sky hover:bg-brand-sky-soft lg:self-auto"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-sky text-white">
              <Play className="h-3.5 w-3.5 fill-current pl-0.5" />
            </span>
            Ver recorrido en video
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar fotos por sector"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-brand-navy text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-brand-sky-soft hover:text-brand-navy"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, index) => {
            const isWide = activeCategory === "Todas" && index === 0;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`group relative overflow-hidden rounded-3xl border border-border-warm bg-white text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-navy/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy ${
                  isWide ? "sm:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    isWide ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={
                      isWide
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-brand-navy/10 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-navy backdrop-blur-xs">
                    {photo.category}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-brand-navy/70 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <h3 className="font-serif text-lg font-semibold leading-snug">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/90 sm:text-sm">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Photos */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/90 p-4 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Cerrar imagen"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy/80 text-white transition-colors hover:bg-brand-navy"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-slate-950">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Foto anterior"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-navy shadow-md transition-transform hover:scale-105"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Siguiente foto"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredPhotos.length)
                    }
                    className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-navy shadow-md transition-transform hover:scale-105"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-brand-sky uppercase">
                  {selectedPhoto.category}
                </p>
                <h3 className="font-serif text-xl font-semibold text-brand-navy">
                  {selectedPhoto.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">{selectedPhoto.caption}</p>
              </div>
              <span className="shrink-0 text-xs font-medium text-slate-500">
                {selectedIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Video Tour Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Recorrido en video por Residencia Shaiel"
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/90 p-4 backdrop-blur-xs"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border-warm px-6 py-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-brand-navy">
                  Recorrido por Residencia Shaiel
                </h3>
                <p className="text-xs text-slate-500">{SITE_CONFIG.address.full}</p>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Cerrar video"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-warm text-brand-navy transition-colors hover:bg-brand-sky-soft"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-black">
              <video
                controls
                playsInline
                preload="metadata"
                poster={SITE_CONFIG.media.tourVideoPoster}
                className="max-h-[75vh] w-full"
              >
                <source src={SITE_CONFIG.media.tourVideo} type="video/mp4" />
                Tu navegador no soporta la reproducción de video.
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
