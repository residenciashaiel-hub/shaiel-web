"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS, getWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "./SocialIcons";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="preguntas" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-brand-sage-soft px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-sage uppercase">
            Preguntas frecuentes
          </span>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            Respuestas claras para acompañarte en la decisión
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Si tenés alguna otra inquietud sobre nuestra dinámica diaria o querés conversar
            personalmente, estamos disponibles todos los días de 8:00 a 20:00 hs.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-brand-sky/40 bg-white shadow-md shadow-brand-navy/5"
                    : "border-border-warm bg-white/80 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-brand-navy sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-brand-sky transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border-warm/70 px-6 pt-4 pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl border border-brand-sky/25 bg-brand-sky-soft/60 p-6 text-center sm:p-8">
          <p className="font-serif text-xl font-semibold text-brand-navy">
            ¿Preferís conversar directamente con nosotros?
          </p>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Respondemos consultas y coordinamos visitas sin compromiso por WhatsApp o teléfono.
          </p>
          <div className="mt-5">
            <a
              href={getWhatsAppUrl(
                "Hola Residencia Shaiel, tengo una consulta y me gustaría conversar con ustedes."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1f8a4c] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#197540]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
