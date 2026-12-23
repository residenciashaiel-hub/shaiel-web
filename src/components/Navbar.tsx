"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG, getWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "./SocialIcons";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#inicio"
          className="flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
          onClick={() => setMenuOpen(false)}
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border-warm bg-white p-0.5 shadow-2xs">
            <Image
              src={SITE_CONFIG.media.logo}
              alt={`Logo de ${SITE_CONFIG.name}`}
              fill
              sizes="48px"
              className="object-contain"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-tight text-brand-navy sm:text-xl">
              {SITE_CONFIG.name}
            </span>
            <span className="block text-[11px] font-medium text-slate-600 sm:text-xs">
              Larga estadía y Centro de Día
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-surface-warm hover:text-brand-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy transition-colors hover:text-brand-sky"
          >
            <Phone className="h-4 w-4 text-brand-sky" />
            {SITE_CONFIG.contact.phoneDisplay}
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1f8a4c] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#197540]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir por WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1f8a4c] text-white shadow-sm"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-white text-brand-navy"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-border-warm bg-white px-4 pt-3 pb-5 shadow-lg lg:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-brand-navy hover:bg-surface-warm"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-border-warm pt-4">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-navy/20 px-4 py-3 text-sm font-semibold text-brand-navy"
            >
              <Phone className="h-4 w-4 text-brand-sky" />
              Llamar al {SITE_CONFIG.contact.phoneDisplay}
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1f8a4c] px-4 py-3 text-sm font-semibold text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Coordinar visita por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
