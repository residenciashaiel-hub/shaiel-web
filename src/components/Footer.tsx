import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG, getWhatsAppUrl } from "@/data/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white p-1 shadow-md">
                <Image
                  src={SITE_CONFIG.media.logo}
                  alt={`Logo de ${SITE_CONFIG.name}`}
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-bold tracking-tight">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-xs text-white/75">{SITE_CONFIG.tagline}</p>
              </div>
            </div>

            <p className="mt-4 max-w-sm font-serif text-base italic text-brand-sky-soft/90">
              “{SITE_CONFIG.slogan} {SITE_CONFIG.sloganSub}.”
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">
              {SITE_CONFIG.hours.operation}. Atención y visitas de{" "}
              {SITE_CONFIG.hours.attentionShort}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-brand-sky uppercase">
              Secciones
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold tracking-wide text-brand-sky uppercase">
              Contacto directo
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-sky" />
                <a
                  href={SITE_CONFIG.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {SITE_CONFIG.address.full}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-sky" />
                <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-white">
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-sky" />
                <a href={SITE_CONFIG.contact.emailHref} className="hover:text-white">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1f8a4c] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#197540]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={SITE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <InstagramIcon className="h-4 w-4" />
                {SITE_CONFIG.social.instagramHandle}
              </a>
              {SITE_CONFIG.social.facebookUrl && (
                <a
                  href={SITE_CONFIG.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <FacebookIcon className="h-4 w-4" />
                  Facebook
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row">
          <p>
            © {SITE_CONFIG.name} · Barrio Río Grande, Neuquén, Argentina. Todos los
            derechos reservados.
          </p>
          <p>Servicios exclusivos para residentes y Centro de Día.</p>
        </div>
      </div>
    </footer>
  );
}
