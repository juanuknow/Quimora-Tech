import { UtensilsCrossed, Stethoscope, Building2, Store, type LucideIcon } from "lucide-react";
import type { Locale, Localized } from "./i18n";

/**
 * Páginas de industria (`/para/[slug]`) — SEO programático segmentado por
 * tipo de negocio, no por servicio. `services-data.ts` responde a "qué
 * construimos" (landing, tienda online, ...); esto responde a "para quién":
 * mismo negocio, dolor y beneficios distintos según el rubro.
 *
 * Cada entrada necesita copy propio y diferenciado — no rellenar con texto
 * genérico solo para sumar páginas al sitemap.
 */
export type VerticalSlug = "restaurantes" | "clinicas" | "inmobiliarias" | "tiendas";

interface VerticalBase {
  /** Segmento de `/para/[slug]`; igual en ambos idiomas. */
  slug: VerticalSlug;
  icon: LucideIcon;
}

interface VerticalCopy {
  /** En minúscula, para insertar en frases: "una web para ${name}". */
  name: string;
  title: string;
  metaDescription: string;
  intro: string;
  painPoints: readonly string[];
  benefits: readonly string[];
}

export type Vertical = VerticalBase & VerticalCopy;

const VERTICAL_BASE: readonly VerticalBase[] = [
  { slug: "restaurantes", icon: UtensilsCrossed },
  { slug: "clinicas", icon: Stethoscope },
  { slug: "inmobiliarias", icon: Building2 },
  { slug: "tiendas", icon: Store },
];

const VERTICAL_COPY: Localized<Record<VerticalSlug, VerticalCopy>> = {
  es: {
    restaurantes: {
      name: "restaurantes y cafeterías",
      title: "Páginas web para restaurantes y cafeterías",
      metaDescription:
        "Sitios web para restaurantes y cafeterías en Cali: menú siempre actualizado, reservas por WhatsApp y ficha optimizada para búsquedas locales.",
      intro:
        "Tu carta cambia, tus horarios cambian y tus clientes deciden dónde comer en segundos. Tu web tiene que seguirles el ritmo, no frenarlos.",
      painPoints: [
        "Actualizar el menú significa rehacer un PDF o publicar en redes, y aun así muchos clientes no lo ven",
        "Recibes llamadas y mensajes repetidos preguntando horario, ubicación o si hay mesa disponible",
        'No apareces cuando alguien busca "restaurante cerca de mí" en Google, y ese cliente termina en la competencia',
      ],
      benefits: [
        "Menú digital siempre actualizado, sin depender de un PDF desactualizado",
        "Reservas y pedidos directos por WhatsApp, con un clic desde el celular",
        'Ficha optimizada para búsquedas locales ("restaurante en [tu zona]")',
        "Fotos, ubicación y horario que generan confianza antes de que el cliente llegue",
      ],
    },
    clinicas: {
      name: "clínicas y consultorios",
      title: "Páginas web para clínicas y consultorios",
      metaDescription:
        "Sitios web para clínicas, consultorios y profesionales de la salud: agendamiento de citas online, recordatorios automáticos y perfil profesional.",
      intro:
        "Un paciente elige a su especialista antes de escribirle: lo que encuentra en tu web define si agenda contigo o sigue buscando.",
      painPoints: [
        "Tu recepción se satura respondiendo por WhatsApp las mismas preguntas sobre horarios y disponibilidad",
        "Los pacientes cancelan o no llegan porque agendar una cita implica llamar en horario de oficina",
        "No transmites la confianza que un paciente necesita antes de elegir un especialista",
      ],
      benefits: [
        "Agendamiento de citas online, disponible fuera de horario de atención",
        "Recordatorios automáticos que reducen las inasistencias",
        "Perfil de cada especialista con su experiencia y especialidad",
        "Diseño profesional que proyecta la confianza que el sector exige",
      ],
    },
    inmobiliarias: {
      name: "inmobiliarias",
      title: "Páginas web para inmobiliarias",
      metaDescription:
        "Sitios web para inmobiliarias: catálogo propio de inmuebles con filtros, ficha por propiedad y formulario que califica al interesado.",
      intro:
        "En los portales genéricos compites por precio contra miles de anuncios iguales. En tu propia web, compites con tu marca.",
      painPoints: [
        "Publicas tus inmuebles en portales genéricos y desapareces entre miles de anuncios similares",
        "No tienes un catálogo propio: cada inmueble nuevo es una publicación suelta en redes que se pierde en 24 horas",
        "Los interesados se mezclan en WhatsApp sin un formulario previo que filtre quién realmente está listo para comprar o arrendar",
      ],
      benefits: [
        "Catálogo de inmuebles con filtros por tipo, zona y presupuesto",
        "Ficha por propiedad con galería, mapa y datos completos",
        "Formulario de contacto que califica al interesado antes de escribirte",
        "SEO local para aparecer cuando alguien busca inmuebles en tu zona",
      ],
    },
    tiendas: {
      name: "tiendas físicas",
      title: "Páginas web para tiendas físicas",
      metaDescription:
        "Sitios web para tiendas físicas: catálogo permanente indexado por Google, pedidos por WhatsApp sin comisiones y base para vender en línea.",
      intro:
        "Tu tienda ya tiene clientes fieles. Tu web es lo que te permite ganar los que aún no te conocen y te buscan en Google.",
      painPoints: [
        "Dependes solo de las redes sociales, donde el algoritmo decide quién te ve y cuándo",
        "No tienes un catálogo propio: cada producto nuevo es una historia que desaparece en 24 horas",
        "Pierdes ventas de clientes que buscan tu tienda en Google y no te encuentran",
      ],
      benefits: [
        "Catálogo online permanente, indexado por Google — no una publicación que caduca",
        "Pedidos directos por WhatsApp, sin comisiones de marketplace",
        "Ficha de negocio optimizada para búsquedas locales",
        "Base lista para crecer hacia ventas en línea cuando lo necesites",
      ],
    },
  },
  en: {
    restaurantes: {
      name: "restaurants and cafés",
      title: "Websites for restaurants and cafés",
      metaDescription:
        "Websites for restaurants and cafés: an always-current menu, WhatsApp reservations and a listing optimized for local search.",
      intro:
        "Your menu changes, your hours change and your customers decide where to eat in seconds. Your website has to keep up with them, not slow them down.",
      painPoints: [
        "Updating the menu means redoing a PDF or posting on social media, and many customers still never see it",
        "You get the same calls and messages over and over asking about hours, location or whether a table is free",
        'You don\'t show up when someone searches "restaurant near me" on Google, and that customer ends up at a competitor',
      ],
      benefits: [
        "A digital menu that's always current, no outdated PDF",
        "Reservations and orders straight through WhatsApp, one tap from a phone",
        'A listing optimized for local search ("restaurant in [your area]")',
        "Photos, location and hours that build trust before the customer arrives",
      ],
    },
    clinicas: {
      name: "clinics and medical practices",
      title: "Websites for clinics and medical practices",
      metaDescription:
        "Websites for clinics, practices and health professionals: online appointment booking, automatic reminders and professional profiles.",
      intro:
        "Patients choose their specialist before they ever message them: what they find on your website decides whether they book with you or keep looking.",
      painPoints: [
        "Your front desk is swamped answering the same WhatsApp questions about hours and availability",
        "Patients cancel or don't show up because booking means calling during office hours",
        "You don't convey the trust a patient needs before choosing a specialist",
      ],
      benefits: [
        "Online appointment booking, available outside office hours",
        "Automatic reminders that reduce no-shows",
        "A profile for each specialist with their experience and specialty",
        "Professional design that conveys the trust the sector demands",
      ],
    },
    inmobiliarias: {
      name: "real estate agencies",
      title: "Websites for real estate agencies",
      metaDescription:
        "Websites for real estate agencies: your own property catalog with filters, a page per listing and a form that qualifies leads.",
      intro:
        "On generic portals you compete on price against thousands of identical listings. On your own website, you compete with your brand.",
      painPoints: [
        "You list your properties on generic portals and disappear among thousands of similar ads",
        "You have no catalog of your own: every new property is a loose social post that's gone in 24 hours",
        "Leads pile up in WhatsApp with no prior form to filter who is really ready to buy or rent",
      ],
      benefits: [
        "Property catalog with filters by type, area and budget",
        "A page per property with gallery, map and full details",
        "A contact form that qualifies leads before they message you",
        "Local SEO so you show up when someone searches for properties in your area",
      ],
    },
    tiendas: {
      name: "brick-and-mortar stores",
      title: "Websites for brick-and-mortar stores",
      metaDescription:
        "Websites for physical stores: a permanent catalog indexed by Google, commission-free WhatsApp orders and a base to sell online.",
      intro:
        "Your store already has loyal customers. Your website is what lets you win the ones who don't know you yet and are searching on Google.",
      painPoints: [
        "You rely only on social media, where the algorithm decides who sees you and when",
        "You have no catalog of your own: every new product is a story that disappears in 24 hours",
        "You lose sales from customers who search for your store on Google and can't find you",
      ],
      benefits: [
        "A permanent online catalog indexed by Google — not a post that expires",
        "Direct WhatsApp orders, with no marketplace commissions",
        "A business listing optimized for local search",
        "A foundation ready to grow into online sales when you need it",
      ],
    },
  },
};

function buildVerticals(locale: Locale): readonly Vertical[] {
  return VERTICAL_BASE.map((base) => ({ ...base, ...VERTICAL_COPY[locale][base.slug] }));
}

const VERTICALS: Localized<readonly Vertical[]> = {
  es: buildVerticals("es"),
  en: buildVerticals("en"),
};

export function getVerticals(locale: Locale): readonly Vertical[] {
  return VERTICALS[locale];
}

export function getVerticalBySlug(slug: VerticalSlug, locale: Locale): Vertical {
  const vertical = VERTICALS[locale].find((v) => v.slug === slug);
  if (!vertical) {
    throw new Error(`No existe una industria con slug "${slug}" en verticals-data.ts`);
  }
  return vertical;
}
