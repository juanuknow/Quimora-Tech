import type { ComponentType } from "react";
import { RestaurantLogo } from "../components/hero-demo/RestaurantLogo";
import { StoreLogo } from "../components/hero-demo/StoreLogo";
import { ClinicLogo } from "../components/hero-demo/ClinicLogo";
import { RealEstateLogo } from "../components/hero-demo/RealEstateLogo";
import type { Locale, Localized } from "./i18n";

export type HeroDemoKey = "restaurantes" | "tiendas" | "clinicas" | "inmobiliarias";

/** Datos del negocio ficticio que no dependen del idioma. */
type HeroDemoBase = {
  name: string;
  domain: string;
  logo: ComponentType;
};

/** Textos de la miniatura en un idioma. */
type HeroDemoCopy = {
  label: string;
  benefit: string;
  navigation: readonly string[];
  /** Reading order of the real text in each miniature. SVG artwork stays in its component. */
  copy: readonly string[];
};

/** Fictional businesses from the v2 prototype. Never customer testimonials. */
export type HeroDemoData = HeroDemoBase & HeroDemoCopy;

/** Orden de las pestañas del selector. */
export const HERO_DEMO_KEYS: readonly HeroDemoKey[] = [
  "restaurantes",
  "tiendas",
  "clinicas",
  "inmobiliarias",
];

const HERO_DEMO_BASE: Record<HeroDemoKey, HeroDemoBase> = {
  restaurantes: { name: "Cazuela & Brasa", domain: "cazuelaybrasa.co", logo: RestaurantLogo },
  tiendas: { name: "Almendra", domain: "almendratienda.co", logo: StoreLogo },
  clinicas: { name: "Odontología Arce", domain: "odontologiaarce.co", logo: ClinicLogo },
  inmobiliarias: {
    name: "Ceiba Inmobiliaria",
    domain: "ceibainmobiliaria.co",
    logo: RealEstateLogo,
  },
};

/**
 * Cada `copy` sigue el orden de lectura de su miniatura: las dos versiones
 * deben tener el mismo número de entradas en la misma posición.
 */
const HERO_DEMO_COPY: Localized<Record<HeroDemoKey, HeroDemoCopy>> = {
  es: {
    restaurantes: {
      label: "Restaurante",
      benefit: "Menú digital siempre actualizado y reservas por WhatsApp con un clic.",
      navigation: ["Menú", "Reservas", "Ubicación"],
      copy: [
        "Cocina vallecaucana a la brasa",
        "Abierto hoy · 12:00 – 22:00 · Granada, Cali",
        "Menú del día · actualizado hoy",
        "Bandeja de la casa",
        "Chicharrón, maduro, arroz, frijol",
        "$ 28.000",
        "Sancocho de gallina",
        "Los domingos, con aguacate",
        "$ 24.000",
        "Limonada de coco",
        "Natural, sin azúcar añadida",
        "$ 9.000",
        "Reservar mesa por WhatsApp",
      ],
    },
    tiendas: {
      label: "Tienda",
      benefit: "Catálogo permanente que Google indexa y pedidos por WhatsApp sin comisiones.",
      navigation: ["Mujer", "Hogar", "Carrito (2)"],
      copy: [
        "Nueva colección artesanal",
        "Hecho en el Valle · Envíos en Cali",
        "Más vendidos",
        "Blusa en lino",
        "$ 89.000",
        "Mochila tejida",
        "$ 120.000",
        "Taza de barro",
        "$ 35.000",
        "-15%",
        "Pedir por WhatsApp · sin comisiones",
      ],
    },
    clinicas: {
      label: "Clínica",
      benefit: "Agendamiento de citas online con recordatorios que reducen las inasistencias.",
      navigation: ["Tratamientos", "Equipo", "Citas"],
      copy: [
        "Dra. Valeria Arce",
        "Ortodoncia y estética dental · 12 años",
        "★★★★★",
        "4,9 · 186 opiniones",
        "Agenda tu valoración · noviembre",
        "Lun",
        "17",
        "Mar",
        "18",
        "Mié",
        "19",
        "Jue",
        "20",
        "Vie",
        "21",
        "8:00",
        "9:30",
        "11:00",
        "14:30",
        "16:00",
        "17:30",
        "Recordatorio automático",
        "Te avisamos 24 h antes por WhatsApp",
        "Confirmar cita · Mié 19, 9:30",
      ],
    },
    inmobiliarias: {
      label: "Inmobiliaria",
      benefit: "Catálogo propio con filtros y visitas agendadas desde cada inmueble.",
      navigation: ["Venta", "Arriendo", "Avalúos"],
      copy: [
        "Tipo",
        "Apartamento ▾",
        "Zona",
        "Sur ▾",
        "Hasta",
        "$ 450 M ▾",
        "48 inmuebles · 12 nuevos esta semana",
        "Apto en Ciudad Jardín",
        "3 hab · 2 baños · 82 m²",
        "$ 395.000.000",
        "Casa en Pance",
        "4 hab · 3 baños · 140 m²",
        "Arriendo $ 4,2 M",
        "Agendar visita a este inmueble",
      ],
    },
  },
  en: {
    restaurantes: {
      label: "Restaurant",
      benefit: "An always-current digital menu and one-tap WhatsApp reservations.",
      navigation: ["Menu", "Reservations", "Location"],
      copy: [
        "Grilled Valle del Cauca cuisine",
        "Open today · 12:00 – 22:00 · Granada, Cali",
        "Today's menu · updated today",
        "House platter",
        "Pork belly, plantain, rice, beans",
        "$ 28.000",
        "Chicken sancocho",
        "Sundays, with avocado",
        "$ 24.000",
        "Coconut lemonade",
        "Natural, no added sugar",
        "$ 9.000",
        "Book a table on WhatsApp",
      ],
    },
    tiendas: {
      label: "Store",
      benefit: "A permanent catalog that Google indexes and commission-free WhatsApp orders.",
      navigation: ["Women", "Home", "Cart (2)"],
      copy: [
        "New handmade collection",
        "Made in Valle · Shipping in Cali",
        "Best sellers",
        "Linen blouse",
        "$ 89.000",
        "Woven bag",
        "$ 120.000",
        "Clay mug",
        "$ 35.000",
        "-15%",
        "Order on WhatsApp · no commissions",
      ],
    },
    clinicas: {
      label: "Clinic",
      benefit: "Online appointment booking with reminders that reduce no-shows.",
      navigation: ["Treatments", "Team", "Appointments"],
      copy: [
        "Dr. Valeria Arce",
        "Orthodontics and cosmetic dentistry · 12 years",
        "★★★★★",
        "4.9 · 186 reviews",
        "Book your consultation · November",
        "Mon",
        "17",
        "Tue",
        "18",
        "Wed",
        "19",
        "Thu",
        "20",
        "Fri",
        "21",
        "8:00",
        "9:30",
        "11:00",
        "14:30",
        "16:00",
        "17:30",
        "Automatic reminder",
        "We'll message you on WhatsApp 24 h before",
        "Confirm appointment · Wed 19, 9:30",
      ],
    },
    inmobiliarias: {
      label: "Real estate",
      benefit: "Your own catalog with filters and visits booked from each property.",
      navigation: ["For sale", "For rent", "Appraisals"],
      copy: [
        "Type",
        "Apartment ▾",
        "Area",
        "South ▾",
        "Up to",
        "$ 450 M ▾",
        "48 properties · 12 new this week",
        "Apartment in Ciudad Jardín",
        "3 bd · 2 ba · 82 m²",
        "$ 395.000.000",
        "House in Pance",
        "4 bd · 3 ba · 140 m²",
        "Rent $ 4,2 M",
        "Book a visit to this property",
      ],
    },
  },
};

/** Miniatura ya combinada para el idioma pedido. */
export function getHeroDemo(key: HeroDemoKey, locale: Locale): HeroDemoData {
  return { ...HERO_DEMO_BASE[key], ...HERO_DEMO_COPY[locale][key] };
}
