"use client";

import { useState, type FormEvent } from "react";
import { Clock, ExternalLink, Mail, MapPin, Phone, Send } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./SocialIcons";

export function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [modality, setModality] = useState("Estadía Permanente");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      "Hola Residencia Shaiel, escribo desde la página web:",
      name.trim() ? `• Nombre: ${name.trim()}` : null,
      phone.trim() ? `• Teléfono: ${phone.trim()}` : null,
      `• Modalidad de interés: ${modality}`,
      message.trim() ? `• Consulta: ${message.trim()}` : null,
    ].filter(Boolean);

    const url = getWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contacto"
      className="scroll-mt-20 bg-surface-warm/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-navy uppercase shadow-2xs">
            Contacto y ubicación
          </span>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            Vení a conocernos en Barrio Río Grande
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Escribinos para consultar disponibilidad, despejar dudas o coordinar una
            visita presencial con total tranquilidad.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive WhatsApp Form */}
          <div className="rounded-3xl border border-border-warm bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
            <h3 className="font-serif text-2xl font-semibold text-brand-navy">
              Envianos tu consulta
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Completá estos datos y se abrirá WhatsApp con tu mensaje listo para enviar.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-brand-navy"
                >
                  Tu nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej: María Laura"
                  className="w-full rounded-xl border border-border-warm bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand-sky focus:bg-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-sm font-medium text-brand-navy"
                  >
                    Teléfono (opcional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej: 299 123-4567"
                    className="w-full rounded-xl border border-border-warm bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand-sky focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-modality"
                    className="mb-1.5 block text-sm font-medium text-brand-navy"
                  >
                    Modalidad de interés
                  </label>
                  <select
                    id="contact-modality"
                    value={modality}
                    onChange={(e) => setModality(e.target.value)}
                    className="w-full rounded-xl border border-border-warm bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand-sky focus:bg-white"
                  >
                    <option value="Estadía Permanente">Estadía Permanente</option>
                    <option value="Estadía Transitoria">Estadía Transitoria</option>
                    <option value="Centro de Día">Centro de Día</option>
                    <option value="Coordinar una visita">Coordinar una visita</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-brand-navy"
                >
                  ¿En qué podemos ayudarte?
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Contanos brevemente qué estás buscando o qué día te gustaría visitarnos..."
                  className="w-full resize-none rounded-xl border border-border-warm bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand-sky focus:bg-white"
                />
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1f8a4c] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#1f8a4c]/20 transition-all hover:bg-[#197540]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Enviar por WhatsApp
                </button>
                <a
                  href={`${SITE_CONFIG.contact.emailHref}?subject=${encodeURIComponent(
                    `Consulta desde web - ${modality}`
                  )}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-white px-5 py-3.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-surface-warm"
                >
                  <Send className="h-4 w-4 text-brand-sky" />
                  Por email
                </a>
              </div>
            </form>
          </div>

          {/* Right: Direct Info + Map */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border-warm bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sky-soft text-brand-sky">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-brand-navy">Dirección</h3>
                <p className="mt-1 text-sm text-slate-600">
                  {SITE_CONFIG.address.street}, {SITE_CONFIG.address.neighborhood}
                  <br />
                  {SITE_CONFIG.address.city}, {SITE_CONFIG.address.country}
                </p>
                <a
                  href={SITE_CONFIG.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-sky hover:text-brand-navy"
                >
                  Cómo llegar en Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="rounded-2xl border border-border-warm bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sage-soft text-brand-sage">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-brand-navy">Horarios</h3>
                <p className="mt-1 text-sm text-slate-600">
                  <strong className="font-medium text-brand-navy">Atención:</strong>{" "}
                  {SITE_CONFIG.hours.attentionShort}
                  <br />
                  <strong className="font-medium text-brand-navy">Residencia:</strong>{" "}
                  {SITE_CONFIG.hours.operationShort}
                </p>
              </div>

              <div className="rounded-2xl border border-border-warm bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sky-soft text-brand-sky">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-brand-navy">
                  Teléfono y WhatsApp
                </h3>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="mt-1 block text-base font-semibold text-brand-navy hover:text-brand-sky"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-brand-navy"
                >
                  <Mail className="h-3.5 w-3.5 text-brand-sky" />
                  {SITE_CONFIG.contact.email}
                </a>
              </div>

              <div className="rounded-2xl border border-border-warm bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sky-soft text-brand-sky">
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-brand-navy">
                  Redes sociales
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Seguí nuestro día a día y novedades:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={SITE_CONFIG.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-sky-soft px-3 py-1.5 text-xs font-semibold text-brand-navy transition-colors hover:bg-brand-sky hover:text-white"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    {SITE_CONFIG.social.instagramHandle}
                  </a>
                  {SITE_CONFIG.social.facebookUrl && (
                    <a
                      href={SITE_CONFIG.social.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-sky-soft px-3 py-1.5 text-xs font-semibold text-brand-navy transition-colors hover:bg-brand-sky hover:text-white"
                    >
                      <FacebookIcon className="h-3.5 w-3.5" />
                      Facebook
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border border-border-warm bg-white shadow-sm">
              <iframe
                title="Mapa de ubicación de Residencia Shaiel en Tilcara 155, Neuquén"
                src={SITE_CONFIG.address.mapsEmbedUrl}
                className="h-64 w-full border-0 sm:h-72"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
