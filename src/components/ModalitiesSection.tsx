import { Check } from "lucide-react";
import { MODALITIES, getWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "./SocialIcons";

export function ModalitiesSection() {
  return (
    <section
      id="modalidades"
      className="scroll-mt-20 bg-surface-warm/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-navy uppercase shadow-2xs">
            Modalidades de estadía
          </span>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            Nos adaptamos a lo que cada familia necesita
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Ya sea para vivir de manera permanente, transitar un período temporal o
            compartir una jornada activa en compañía, tenemos una propuesta pensada para vos.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {MODALITIES.map((modality) => (
            <article
              key={modality.id}
              className={`flex flex-col rounded-3xl border p-7 transition-all hover:-translate-y-1 sm:p-8 ${
                modality.featured
                  ? "border-brand-sky/50 bg-white shadow-xl shadow-brand-navy/10 ring-1 ring-brand-sky/20"
                  : "border-border-warm bg-white/95 shadow-sm hover:shadow-lg hover:shadow-brand-navy/5"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    modality.featured
                      ? "bg-brand-sky-soft text-brand-navy"
                      : "bg-surface-warm text-brand-navy"
                  }`}
                >
                  {modality.badge}
                </span>
                {modality.featured && (
                  <span className="text-xs font-semibold text-brand-sage">
                    Más elegida
                  </span>
                )}
              </div>

              <h3 className="mt-5 font-serif text-2xl font-semibold text-brand-navy">
                {modality.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {modality.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-border-warm pt-6">
                {modality.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-sage-soft text-brand-sage">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <a
                  href={getWhatsAppUrl(modality.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all ${
                    modality.featured
                      ? "bg-brand-navy text-white hover:bg-brand-navy/90 shadow-md shadow-brand-navy/15"
                      : "border border-brand-navy/20 bg-background text-brand-navy hover:border-brand-navy hover:bg-brand-navy hover:text-white"
                  }`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Consultar por {modality.title}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
