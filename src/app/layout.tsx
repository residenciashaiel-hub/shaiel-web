import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? SITE_CONFIG.url;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_CONFIG.name} | Residencia de Adultos Mayores y Centro de Día en Neuquén`,
  description: SITE_CONFIG.description,
  keywords: [
    "Residencia Shaiel",
    "residencia de adultos mayores Neuquén",
    "hogar de ancianos Neuquén",
    "centro de día Neuquén",
    "Barrio Río Grande Neuquén",
    "estadía permanente adultos mayores",
    "estadía transitoria adultos mayores",
    "enfermería 24 hs Neuquén",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.slogan}`,
    description: SITE_CONFIG.description,
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: SITE_CONFIG.media.ogBanner,
        width: 1177,
        height: 540,
        alt: `${SITE_CONFIG.name} - ${SITE_CONFIG.slogan}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.slogan}`,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.media.ogBanner],
  },
  icons: {
    icon: SITE_CONFIG.media.logo,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.name,
    url: SITE_URL,
    image: `${SITE_URL}${SITE_CONFIG.media.ogBanner}`,
    description: SITE_CONFIG.description,
    slogan: `${SITE_CONFIG.slogan} ${SITE_CONFIG.sloganSub}`,
    telephone: "+5492995299747",
    email: SITE_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tilcara 155, Barrio Río Grande",
      addressLocality: "Neuquén",
      addressRegion: "Neuquén",
      addressCountry: "AR",
    },
    openingHours: "Mo-Su 08:00-20:00",
    sameAs: [
      SITE_CONFIG.social.instagramUrl,
      ...(SITE_CONFIG.social.facebookUrl
        ? [SITE_CONFIG.social.facebookUrl]
        : []),
    ],
  };

  return (
    <html
      lang="es-AR"
      className={`${plusJakarta.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-brand-sky-soft selection:text-brand-navy">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
