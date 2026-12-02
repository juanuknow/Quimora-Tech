import type { Locale, Localized } from "./i18n";

/**
 * Identificador estable de cada plan (el nombre en español). Lo usan los
 * eventos de analítica, así que no cambia con el idioma.
 */
export type PlanId = "Emprendedor" | "Presencia" | "Crecimiento" | "A Medida";

/** Datos del plan que no dependen del idioma. */
interface PlanBase {
  id: PlanId;
  /** Plan cuyo contenido incluye este (se muestra con su nombre localizado). */
  includesPlan?: PlanId;
  defaultSelected?: boolean;
  /** Sin precio fijo: se cotiza según el alcance. */
  quoted?: boolean;
}

/** Textos del plan en un idioma. `adds` contiene solo lo que suma cada nivel. */
interface PlanCopy {
  name: string;
  price: string;
  period: string;
  promo: string | null;
  audience: string;
  description: string;
  delivery: string;
  support: string;
  includesNote?: string;
  adds: readonly string[];
}

export type Plan = PlanBase & PlanCopy;

/** Fuente única de planes, en orden. Los textos viven en `PLAN_COPY`. */
const PLAN_BASE: readonly PlanBase[] = [
  { id: "Emprendedor" },
  { id: "Presencia", includesPlan: "Emprendedor", defaultSelected: true },
  { id: "Crecimiento", includesPlan: "Presencia" },
  { id: "A Medida", quoted: true },
];

const PLAN_COPY: Localized<Record<PlanId, PlanCopy>> = {
  es: {
    Emprendedor: {
      name: "Emprendedor",
      price: "Desde $450.000 COP",
      period: "Pago único",
      promo: "Hosting 3 meses + dominio incluidos",
      audience: "Para empezar a vender en línea",
      description:
        "Tu negocio en internet en una sola página: lo que ofreces y un canal directo para recibir pedidos.",
      delivery: "2–3 semanas",
      support: "Durante el lanzamiento",
      adds: [
        "Sitio de una página con tu marca",
        "Catálogo de productos o servicios",
        "Información de tu negocio: horario, ubicación y contacto",
        "Enlace directo a WhatsApp",
      ],
    },
    Presencia: {
      name: "Presencia",
      price: "Desde $650.000 COP",
      period: "Pago único",
      promo: "Hosting 3 meses + dominio incluidos",
      audience: "Para atraer clientes nuevos",
      description: "Una web profesional para presentar tu negocio y facilitar que te contacten.",
      delivery: "2–3 semanas",
      support: "Durante el lanzamiento",
      adds: [
        "Diseño a medida de tu marca",
        "Formulario de contacto",
        "Galería de fotos o portafolio",
        "Mapa con tu ubicación (Google Maps)",
        "Enlaces a tus redes sociales",
        "SEO local: estructura y contenido para búsquedas de tu zona",
        "Google Analytics para medir tus visitas",
      ],
    },
    Crecimiento: {
      name: "Crecimiento",
      price: "Desde $950.000 COP",
      period: "Pago único",
      promo: "Hosting 3 meses + dominio incluidos",
      audience: "Para crecer y administrar tu web",
      description:
        "Más secciones, más control y más datos: tu web crece con tu negocio sin depender de nosotros.",
      delivery: "2–4 semanas",
      support: "1 mes después del lanzamiento",
      adds: [
        "Sitio con varias páginas (inicio, servicios, nosotros…)",
        "Panel para editar tus textos e imágenes",
        "Blog o sección de novedades",
        "SEO en todas las páginas",
        "Google Search Console: ves cómo te encuentran",
        "1 mes de soporte después del lanzamiento",
      ],
    },
    "A Medida": {
      name: "A Medida",
      price: "Cotización personalizada",
      period: "Según alcance",
      promo: null,
      audience: "Para vender, agendar o automatizar",
      description:
        "Cuando tu negocio necesita funciones propias: vender en línea, agendar o conectar tus sistemas.",
      delivery: "Según alcance",
      support: "Según lo acordado en la propuesta",
      includesNote: "Crecimiento, según lo necesites",
      adds: [
        "Tienda online con pagos en línea",
        "Reservas o agendamiento de citas",
        "Integraciones con tus sistemas (inventario, facturación…)",
        "Mantenimiento incluido: alcance y duración en la propuesta",
      ],
    },
  },
  en: {
    Emprendedor: {
      name: "Starter",
      price: "From $450,000 COP",
      period: "One-time payment",
      promo: "3 months of hosting + domain included",
      audience: "To start selling online",
      description:
        "Your business online on a single page: what you offer and a direct channel to receive orders.",
      delivery: "2–3 weeks",
      support: "During launch",
      adds: [
        "One-page site with your branding",
        "Product or service catalog",
        "Your business info: hours, location and contact",
        "Direct WhatsApp link",
      ],
    },
    Presencia: {
      name: "Presence",
      price: "From $650,000 COP",
      period: "One-time payment",
      promo: "3 months of hosting + domain included",
      audience: "To attract new customers",
      description:
        "A professional website to present your business and make it easy to contact you.",
      delivery: "2–3 weeks",
      support: "During launch",
      adds: [
        "Custom design for your brand",
        "Contact form",
        "Photo gallery or portfolio",
        "Map with your location (Google Maps)",
        "Links to your social media",
        "Local SEO: structure and content for searches in your area",
        "Google Analytics to measure your visits",
      ],
    },
    Crecimiento: {
      name: "Growth",
      price: "From $950,000 COP",
      period: "One-time payment",
      promo: "3 months of hosting + domain included",
      audience: "To grow and manage your website",
      description:
        "More sections, more control and more data: your website grows with your business without depending on us.",
      delivery: "2–4 weeks",
      support: "1 month after launch",
      adds: [
        "Multi-page site (home, services, about…)",
        "Dashboard to edit your text and images",
        "Blog or news section",
        "SEO on every page",
        "Google Search Console: see how people find you",
        "1 month of support after launch",
      ],
    },
    "A Medida": {
      name: "Custom",
      price: "Custom quote",
      period: "Based on scope",
      promo: null,
      audience: "To sell, take bookings or automate",
      description:
        "When your business needs its own features: selling online, bookings or connecting your systems.",
      delivery: "Based on scope",
      support: "As agreed in the proposal",
      includesNote: "Growth, as needed",
      adds: [
        "Online store with online payments",
        "Bookings or appointment scheduling",
        "Integrations with your systems (inventory, invoicing…)",
        "Maintenance included: scope and duration set in the proposal",
      ],
    },
  },
};

function buildPlans(locale: Locale): readonly Plan[] {
  return PLAN_BASE.map((base) => ({ ...base, ...PLAN_COPY[locale][base.id] }));
}

const PLANS: Localized<readonly Plan[]> = { es: buildPlans("es"), en: buildPlans("en") };

/** Planes en orden, con los textos del idioma pedido. */
export function getPlans(locale: Locale): readonly Plan[] {
  return PLANS[locale];
}

/** Nombre visible de un plan en el idioma pedido. */
export function getPlanName(id: PlanId, locale: Locale): string {
  return PLAN_COPY[locale][id].name;
}

/**
 * Lo que NO incluye ningún plan. Cada punto se deriva de los datos de arriba
 * (promo de hosting de 3 meses, soporte por plan, funciones solo de A Medida)
 * salvo el de cambios después de aprobar el diseño, que es una política a confirmar.
 */
export const PLAN_EXCLUDES: Localized<readonly string[]> = {
  es: [
    "Redacción de textos y fotografía profesional (los aportas tú o se cotizan aparte)",
    "Hosting y dominio después de los 3 meses incluidos",
    "Soporte fuera del periodo incluido en tu plan",
    "Funciones a medida (tienda, reservas, integraciones): solo en A Medida",
    "Cambios de alcance después de aprobar el diseño: se cotizan aparte",
  ],
  en: [
    "Copywriting and professional photography (you provide them, or they are quoted separately)",
    "Hosting and domain after the 3 included months",
    "Support outside the period included in your plan",
    "Custom features (store, bookings, integrations): only in Custom",
    "Scope changes after the design is approved: quoted separately",
  ],
};

/** Compromisos reales presentes en cualquier proyecto (sin métricas inventadas). */
export const PLAN_INCLUDES: Localized<readonly string[]> = {
  es: [
    "Diseño para celular",
    "Carga rápida",
    "Certificado SSL (https)",
    "SEO técnico",
    "Entrega de accesos y archivos",
    "Acompañamiento en el lanzamiento",
  ],
  en: [
    "Mobile-friendly design",
    "Fast loading",
    "SSL certificate (https)",
    "Technical SEO",
    "Handover of access and files",
    "Launch support",
  ],
};
