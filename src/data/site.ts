export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  note?: string;
  icon:
    | "heart-pulse"
    | "stethoscope"
    | "utensils"
    | "activity"
    | "palette"
    | "users"
    | "trees";
}

export interface ModalityItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  whatsappMessage: string;
  featured?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: "Exterior" | "Interiores" | "Patio verde";
  caption: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "Residencia Shaiel",
  shortName: "SHAIEL",
  url: "https://shaiel-web.vercel.app",
  tagline: "Residencia de larga estadía y centro de día",
  slogan: "Cuidado, contención y calidad de vida",
  sloganSub: "para quienes más querés",
  warmPhrase: "Más que una residencia, un hogar que te acompaña.",
  description:
    "Residencia de adultos mayores y centro de día en Barrio Río Grande, Neuquén. Estadía permanente, transitoria y centro de día con enfermería 24 hs, cocina casera, talleres recreativos y patio con césped natural.",
  address: {
    street: "Tilcara 155",
    neighborhood: "Barrio Río Grande",
    city: "Neuquén",
    province: "Neuquén",
    country: "Argentina",
    full: "Tilcara 155, Barrio Río Grande, Neuquén",
    mapsQuery: "Tilcara 155, Neuquen, Argentina",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Tilcara+155,+Barrio+Rio+Grande,+Neuquen,+Argentina",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Tilcara%20155,%20Neuquen,%20Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  contact: {
    phoneDisplay: "299 529-9747",
    phoneHref: "tel:+5492995299747",
    whatsappNumber: "5492995299747",
    email: "residenciashaiel@gmail.com",
    emailHref: "mailto:residenciashaiel@gmail.com",
  },
  hours: {
    attention: "Todos los días de 8:00 a 20:00 hs",
    attentionShort: "8:00 a 20:00 hs",
    operation: "Funcionamiento 24 hs, los 365 días del año",
    operationShort: "24 hs · 365 días",
  },
  social: {
    instagramHandle: "@residenciashaiel",
    instagramUrl: "https://www.instagram.com/residenciashaiel/",
    facebookUrl: "https://www.facebook.com/share/1CXTBxnJgy/",
  },
  media: {
    logo: "/images/Shaiel%20logo.png",
    banner: "/images/galeria/Banner%20-%20Versi%C3%B3n02.jpg",
    ogBanner: "/images/og-banner.jpg",
    tourVideo: "/images/galeria/20261221_205705.mp4",
    tourVideoPoster: "/images/galeria/20261221_205347.jpg",
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hola Residencia Shaiel, me gustaría hacer una consulta sobre disponibilidad y coordinar una visita.";
  const text = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}

export const NAV_LINKS = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Modalidades", href: "#modalidades" },
  { label: "Servicios", href: "#servicios" },
  { label: "Instalaciones", href: "#instalaciones" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
] as const;

export const MODALITIES: ModalityItem[] = [
  {
    id: "permanente",
    badge: "Hogar 24/365",
    title: "Estadía Permanente",
    description:
      "Un hogar cálido y seguro pensado para el bienestar diario de los adultos mayores, con cuidado profesional permanente y trato cercano.",
    highlights: [
      "Acompañamiento y enfermería las 24 hs",
      "Todas las comidas caseras y balanceadas",
      "Actividades recreativas, actividad física y espacio verde",
      "Comunicación cercana y constante con la familia",
    ],
    whatsappMessage:
      "Hola Residencia Shaiel, quería consultar por la modalidad de Estadía Permanente y coordinar una visita.",
    featured: true,
  },
  {
    id: "transitoria",
    badge: "Acompañamiento temporal",
    title: "Estadía Transitoria",
    description:
      "Pensada para períodos de recuperación, descanso del grupo familiar o necesidades temporales, con acceso a todos nuestros cuidados.",
    highlights: [
      "Flexibilidad según el tiempo que necesite la familia",
      "Cuidado continuo y seguimiento personalizado",
      "Integración a las rutinas y talleres de la residencia",
      "Entorno tranquilo, contenido y hogareño",
    ],
    whatsappMessage:
      "Hola Residencia Shaiel, quería consultar por la modalidad de Estadía Transitoria.",
  },
  {
    id: "centro-de-dia",
    badge: "Jornada activa",
    title: "Centro de Día",
    description:
      "Un espacio para compartir la jornada en compañía, realizar actividades estimulantes y regresar a casa al finalizar el día.",
    highlights: [
      "Socialización, talleres recreativos y vida activa",
      "Comidas caseras durante la estadía diaria",
      "Supervisión y contención durante toda la jornada",
      "Ideal para mantener rutinas saludables y vínculos",
    ],
    whatsappMessage:
      "Hola Residencia Shaiel, quería consultar por horarios y cupos para el Centro de Día.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "enfermeria",
    title: "Enfermería 24 hs",
    description:
      "Presencia y atención permanente durante todo el día y la noche, los 365 días del año, brindando tranquilidad a cada familia.",
    icon: "heart-pulse",
  },
  {
    id: "atencion-medica",
    title: "Atención Médica y Seguimiento",
    description:
      "Control periódico y seguimiento personalizado adaptado a la historia y las necesidades particulares de cada residente.",
    icon: "stethoscope",
  },
  {
    id: "cocina-casera",
    title: "Cocina Casera y Nutrición",
    description:
      "Alimentación casera, rica y balanceada con orientación nutricional, respetando indicaciones médicas y preferencias.",
    icon: "utensils",
  },
  {
    id: "actividad-fisica",
    title: "Actividad Física Adaptada",
    description:
      "Propuestas suaves de movimiento y bienestar pensadas para fomentar la movilidad cotidiana y la vitalidad.",
    note: "Actividad física de bienestar y movilidad (no es kinesiología).",
    icon: "activity",
  },
  {
    id: "talleres",
    title: "Talleres Recreativos",
    description:
      "Encuentros grupales, juegos, estimulación cognitiva y actividades creativas que promueven la alegría y el vínculo.",
    icon: "palette",
  },
  {
    id: "asistencia-social",
    title: "Asistencia Social y Contención",
    description:
      "Acompañamiento humano integral para el residente y escucha activa para sus familiares en cada etapa.",
    icon: "users",
  },
  {
    id: "patio-verde",
    title: "Patio con Césped Natural",
    description:
      "Amplio espacio verde al aire libre para disfrutar del sol, respirar aire fresco, descansar o compartir tardes en familia.",
    icon: "trees",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "fachada",
    src: "/images/galeria/20261121_122240.jpg",
    alt: "Frente de Residencia Shaiel en calle Tilcara 155, Barrio Río Grande, Neuquén",
    title: "Nuestra casa en Barrio Río Grande",
    category: "Exterior",
    caption: "Ubicada en Tilcara 155, en un barrio residencial tranquilo y accesible de Neuquén.",
  },
  {
    id: "comedor",
    src: "/images/galeria/20261122_154857.jpg",
    alt: "Residentes compartiendo en el salón comedor de Residencia Shaiel",
    title: "Comedor y vida compartida",
    category: "Interiores",
    caption: "Un ambiente cálido y luminoso donde compartimos comidas caseras, charlas y talleres.",
  },
  {
    id: "patio-principal",
    src: "/images/galeria/20261221_205347.jpg",
    alt: "Patio con césped natural, sombra de árbol y reposeras en Residencia Shaiel",
    title: "Patio con césped natural",
    category: "Patio verde",
    caption: "Espacio verde al aire libre con sombra natural y reposeras para disfrutar cada tarde.",
  },
  {
    id: "salon-estar",
    src: "/images/galeria/20261122_154847.jpg",
    alt: "Salón principal de estar con techo de madera, televisión y guardado personal",
    title: "Salón de estar y espacios cómodos",
    category: "Interiores",
    caption: "Ambientes amplios, con techos de madera, buena luz natural y espacios organizados.",
  },
  {
    id: "patio-verde-vista",
    src: "/images/galeria/20261221_205417.jpg",
    alt: "Vista amplia del jardín con césped natural y sendero de acceso en Residencia Shaiel",
    title: "Aire libre y tranquilidad",
    category: "Patio verde",
    caption: "Sendero accesible y césped natural para pasar tiempo afuera cuando cada residente guste.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "¿Cómo podemos conocer la residencia antes de tomar una decisión?",
    answer:
      "Te invitamos a visitarnos personalmente en Tilcara 155, Barrio Río Grande. Atendemos consultas y visitas todos los días de 8:00 a 20:00 hs. Podés escribirnos por WhatsApp al 299 529-9747 para coordinar el horario que te quede más cómodo.",
  },
  {
    question: "¿Cuál es la diferencia entre el horario de atención y el funcionamiento?",
    answer:
      "La residencia funciona de manera ininterrumpida las 24 horas, los 365 días del año, con enfermería permanente. El horario de atención al público para consultas administrativas, informes y visitas es de 8:00 a 20:00 hs.",
  },
  {
    question: "¿Los servicios están abiertos al público externo o son solo para residentes?",
    answer:
      "Todos nuestros servicios —enfermería 24 hs, atención médica, nutrición y cocina casera, actividad física, talleres recreativos, asistencia social y patio verde— son exclusivos para las personas que residen en Shaiel o asisten a nuestro Centro de Día.",
  },
  {
    question: "¿La actividad física que se realiza es kinesiología?",
    answer:
      "No. En Residencia Shaiel ofrecemos espacios de actividad física adaptada orientados al movimiento suave, la recreación y el bienestar general. No brindamos sesiones de kinesiología ni rehabilitación kinesiológica.",
  },
  {
    question: "¿Cómo es la alimentación diaria en la residencia?",
    answer:
      "Contamos con cocina casera propia y orientación nutricional, preparando comidas ricas, variadas y equilibradas todos los días, contemplando las indicaciones particulares de cada residente.",
  },
  {
    question: "¿Qué modalidades de estadía ofrecen?",
    answer:
      "Ofrecemos tres opciones pensadas para cada necesidad familiar: Estadía Permanente, Estadía Transitoria (por días, semanas o meses) y Centro de Día para acompañar durante la jornada.",
  },
];
