import {
  Activity,
  HeartPulse,
  Info,
  Palette,
  Stethoscope,
  Trees,
  Users,
  Utensils,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/site";

const ICON_MAP: Record<ServiceItem["icon"], typeof HeartPulse> = {
  "heart-pulse": HeartPulse,
  stethoscope: Stethoscope,
  utensils: Utensils,
  activity: Activity,
  palette: Palette,
  users: Users,
  trees: Trees,
};

export function ServicesSection() {
  return (
    <section id="servicios" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-sky-soft px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-navy uppercase">
              Nuestros servicios
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              Cuidado integral todos los días del año
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Acompañamos la salud, la alimentación, la recreación y el bienestar emocional
              de cada persona que forma parte de nuestra casa.
            </p>
          </div>

          <div className="inline-flex items-start gap-2.5 self-start rounded-2xl border border-brand-sky/30 bg-brand-sky-soft/70 px-4 py-3 text-sm text-brand-navy lg:max-w-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-sky" />
            <span>
              <strong>Servicios exclusivos</strong> para residentes y asistentes de
              nuestro Centro de Día.
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon];
            const isGreen = service.id === "patio-verde";

            return (
              <div
                key={service.id}
                className={`group flex flex-col rounded-3xl border p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-navy/5 sm:p-7 ${
                  isGreen
                    ? "border-brand-sage/30 bg-gradient-to-br from-brand-sage-soft/70 via-white to-white sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8"
                    : "border-border-warm bg-white"
                }`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                    isGreen
                      ? "bg-brand-sage text-white lg:h-14 lg:w-14"
                      : "bg-brand-sky-soft text-brand-navy group-hover:bg-brand-sky group-hover:text-white"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <div className={isGreen ? "mt-4 lg:mt-0 lg:flex-1" : "mt-5 flex-1"}>
                  <h3 className="text-lg font-semibold text-brand-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    {service.description}
                  </p>
                  {service.note && (
                    <p className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-surface-warm px-3 py-1.5 text-xs font-medium text-brand-navy">
                      <Info className="h-3.5 w-3.5 shrink-0 text-brand-sky" />
                      {service.note}
                    </p>
                  )}
                </div>

                {isGreen && (
                  <div className="mt-5 shrink-0 lg:mt-0">
                    <a
                      href="#instalaciones"
                      className="inline-flex items-center justify-center rounded-full border border-brand-sage/30 bg-white px-5 py-2.5 text-sm font-semibold text-brand-sage transition-colors hover:bg-brand-sage hover:text-white"
                    >
                      Ver fotos del patio
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
