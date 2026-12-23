import Image from "next/image";
import { Heart, Home, Sparkles, Sun } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const PILLARS = [
  {
    icon: Home,
    title: "Sensación real de hogar",
    description:
      "Ambientes cálidos, techos de madera, cocina casera y un patio verde pensado para sentirse a gusto cada día.",
  },
  {
    icon: Heart,
    title: "Contención a toda la familia",
    description:
      "Sabemos que elegir una residencia es una decisión importante. Acompañamos con diálogo abierto, cercanía y transparencia.",
  },
  {
    icon: Sun,
    title: "Rutinas activas y respetuosas",
    description:
      "Respetamos los tiempos de cada persona mientras fomentamos la vida social, la recreación y el disfrute al aire libre.",
  },
];

export function AboutSection() {
  return (
    <section id="nosotros" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Photo & Quote Card */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-3xl border border-border-warm bg-surface shadow-xl shadow-brand-navy/8">
              <Image
                src="/images/galeria/20261122_154847.jpg"
                alt="Salón de estar cálido y luminoso de Residencia Shaiel"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/65 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur-xs">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-brand-sky uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Cuidamos lo que más importa
                </div>
                <p className="mt-1.5 font-serif text-lg font-medium text-brand-navy">
                  “{SITE_CONFIG.warmPhrase}”
                </p>
              </div>
            </div>
          </div>

          {/* Story & Values */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-brand-sage-soft px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-sage uppercase">
              Sobre Residencia Shaiel
            </span>

            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Un espacio pensado para vivir con tranquilidad, cuidado y calidez humana
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              En <strong className="font-semibold text-brand-navy">{SITE_CONFIG.name}</strong>{" "}
              creemos que el cuidado de las personas mayores va mucho más allá de cubrir
              necesidades básicas: se trata de escuchar, acompañar, respetar historias de vida
              y ofrecer un lugar donde cada residente se sienta cuidado y contenido.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Ubicados en el tranquilo{" "}
              <strong className="font-medium text-brand-navy">Barrio Río Grande de Neuquén</strong>,
              combinamos el respaldo de un equipo atento las 24 horas con la calidez de una
              casa de verdad: comidas caseras, charlas compartidas y tardes en nuestro patio
              con césped natural.
            </p>

            <div className="mt-8 space-y-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex gap-4 rounded-2xl border border-border-warm bg-white p-5 transition-shadow hover:shadow-md hover:shadow-brand-navy/5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky-soft text-brand-navy">
                      <Icon className="h-5 w-5 text-brand-sky" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-brand-navy">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
