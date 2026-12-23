import { getWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "./SocialIcons";

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp a Residencia Shaiel"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1f8a4c] p-3.5 text-white shadow-lg shadow-[#1f8a4c]/30 transition-all hover:-translate-y-0.5 hover:bg-[#197540] sm:px-5 sm:py-3.5"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">
        Consultanos por WhatsApp
      </span>
    </a>
  );
}
