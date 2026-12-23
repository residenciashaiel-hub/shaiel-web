import Image from "next/image";
import { ArrowDownRight, Clock, HeartHandshake, MapPin, ShieldCheck, Trees } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "./SocialIcons";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#f4efe7] via-background to-background pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-18 lg:pb-28"
    >
      {/* Soft warm & sky organic accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-brand-sky-soft/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-brand-sage-soft/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Brand message */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-brand-sky/30 bg-white/90 px-4 py-1.5 text-sm font-medium text-brand-navy shadow-xs backdrop-blur-xs">
              <MapPin className="h-4 w-4 text-brand-sky" />
              <span>Barrio Río Grande · Neuquén</span>
              <span className="text-border-warm">•</span>
              <span className="inline-flex items-center gap-1.5 text-brand-sage font-semibold">
                <span className="h-2 w-2 rounded-full bg-brand-sage" />
                Lugares disponibles
              </span>
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-brand-navy sm:text-5xl lg:text-[3.35rem]">
              {SITE_CONFIG.slogan}{" "}
              <span className="text-brand-sky italic font-medium">
                {SITE_CONFIG.sloganSub}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700">
              En <strong className="font-semibold text-brand-navy">{SITE_CONFIG.name}</strong>{" "}
              brindamos un entorno cálido, seguro y hogareño para adultos mayores.
              Acompañamos cada día con enfermería 24 hs, cocina casera, actividades
              recreativas y un patio con césped natural para disfrutar al aire libre.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1f8a4c] px-7 py-4 text-base font-semibold text-white shadow-md shadow-[#1f8a4c]/20 transition-all hover:-translate-y-0.5 hover:bg-[#197540] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Coordinar una visita
              </a>

              <a
                href="#instalaciones"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-white/90 px-7 py-4 text-base font-semibold text-brand-navy transition-all hover:border-brand-navy/40 hover:bg-white"
              >
                Conocer la residencia
                <ArrowDownRight className="h-4 w-4 text-brand-sky" />
              </a>
            </div>

            {/* Key trust highlights */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-border-warm pt-7 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-sky-soft text-brand-navy">
                  <ShieldCheck className="h-5 w-5 text-brand-sky" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-navy">Enfermería 24 hs</p>
                  <p className="text-xs text-slate-600">Los 365 días del año</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-sage-soft text-brand-sage">
                  <Trees className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-navy">Patio natural</p>
                  <p className="text-xs text-slate-600">Césped y aire libre</p>
                </div>
              </div>

              <div className="col-span-2 flex items-start gap-2.5 sm:col-span-1">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-warm text-brand-navy">
                  <HeartHandshake className="h-5 w-5 text-brand-navy" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-navy">Trato hogareño</p>
                  <p className="text-xs text-slate-600">Estadía y Centro de Día</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Authentic photo collage */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
                {/* Main photo: Facade of Shaiel */}
                <div className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-3xl border-4 border-white shadow-xl shadow-brand-navy/10">
                  <Image
                    src="/images/galeria/20261121_122240.jpg"
                    alt="Fachada de Residencia Shaiel en Tilcara 155, Barrio Río Grande, Neuquén"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/75 via-brand-navy/25 to-transparent p-4 sm:p-5">
                    <p className="text-sm font-medium text-white/95">
                      {SITE_CONFIG.address.full}
                    </p>
                  </div>
                </div>

                {/* Secondary photo 1: Patio con césped natural */}
                <div className="relative col-span-6 aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-lg shadow-brand-navy/10">
                  <Image
                    src="/images/galeria/20261221_205347.jpg"
                    alt="Patio con césped natural y reposeras en Residencia Shaiel"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-2">
                    <span className="text-xs font-medium text-white">Patio con césped natural</span>
                  </div>
                </div>

                {/* Secondary photo 2: Comedor compartido */}
                <div className="relative col-span-6 aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-lg shadow-brand-navy/10">
                  <Image
                    src="/images/galeria/20261122_154857.jpg"
                    alt="Residentes compartiendo un momento en el salón comedor de Residencia Shaiel"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-2">
                    <span className="text-xs font-medium text-white">Vida compartida</span>
                  </div>
                </div>
              </div>

              {/* Floating warm hours badge */}
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-border-warm bg-white px-5 py-3.5 shadow-md shadow-brand-navy/5 sm:mx-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-sky-soft text-brand-navy">
                    <Clock className="h-5 w-5 text-brand-sky" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-brand-navy">
                      Atención y visitas: {SITE_CONFIG.hours.attentionShort}
                    </p>
                    <p className="text-xs text-slate-600">
                      {SITE_CONFIG.hours.operation}
                    </p>
                  </div>
                </div>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hidden shrink-0 rounded-full bg-brand-sky-soft px-3.5 py-1.5 text-xs font-semibold text-brand-navy transition-colors hover:bg-brand-sky hover:text-white sm:inline-flex"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
