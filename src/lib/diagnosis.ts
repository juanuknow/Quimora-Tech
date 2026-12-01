import {
  Store,
  ShoppingBag,
  UtensilsCrossed,
  Coffee,
  Stethoscope,
  Scale,
  Building2,
  Briefcase,
  CircleEllipsis,
  type LucideIcon,
} from "lucide-react";
import type { Locale, Localized } from "./i18n";

/**
 * Modelo compartido entre la ventana del Diagnóstico y quienes la abren desde
 * otra parte de la página (la sección y el botón flotante).
 */

export type BusinessId =
  | "tienda-fisica"
  | "tienda-online"
  | "restaurante"
  | "cafeteria"
  | "clinica"
  | "abogado"
  | "inmobiliaria"
  | "empresa"
  | "otro";

export interface Option<T extends string> {
  id: T;
  label: string;
  icon: LucideIcon;
}

/** Orden de las opciones e icono de cada una; las etiquetas viven en `BUSINESS_LABEL`. */
const BUSINESS_BASE: readonly { id: BusinessId; icon: LucideIcon }[] = [
  { id: "tienda-fisica", icon: Store },
  { id: "tienda-online", icon: ShoppingBag },
  { id: "restaurante", icon: UtensilsCrossed },
  { id: "cafeteria", icon: Coffee },
  { id: "clinica", icon: Stethoscope },
  { id: "abogado", icon: Scale },
  { id: "inmobiliaria", icon: Building2 },
  { id: "empresa", icon: Briefcase },
  { id: "otro", icon: CircleEllipsis },
];

const BUSINESS_LABEL: Localized<Record<BusinessId, string>> = {
  es: {
    "tienda-fisica": "Tienda física",
    "tienda-online": "Tienda online",
    restaurante: "Restaurante",
    cafeteria: "Cafetería",
    clinica: "Clínica",
    abogado: "Abogado",
    inmobiliaria: "Inmobiliaria",
    empresa: "Empresa",
    otro: "Otro",
  },
  en: {
    "tienda-fisica": "Brick-and-mortar store",
    "tienda-online": "Online store",
    restaurante: "Restaurant",
    cafeteria: "Café",
    clinica: "Clinic",
    abogado: "Law practice",
    inmobiliaria: "Real estate agency",
    empresa: "Company",
    otro: "Other",
  },
};

/** Identificadores válidos, en orden; no dependen del idioma (validación de respuestas guardadas). */
export const BUSINESS_IDS: readonly BusinessId[] = BUSINESS_BASE.map((b) => b.id);

function buildBusinessOptions(locale: Locale): readonly Option<BusinessId>[] {
  return BUSINESS_BASE.map((b) => ({ ...b, label: BUSINESS_LABEL[locale][b.id] }));
}

export const BUSINESS_OPTIONS: Localized<readonly Option<BusinessId>[]> = {
  es: buildBusinessOptions("es"),
  en: buildBusinessOptions("en"),
};

/**
 * Texto de apoyo aprobado en la spec (FR-003). Lo usan la sección
 * `#diagnostico` y la pregunta 1 de la ventana (FR-003b).
 */
export const DIAGNOSIS_INTRO: Localized<string> = {
  es: "Descubre qué oportunidades tiene tu negocio para crecer con tecnología. Responde unas preguntas y recibe una recomendación personalizada, completamente gratis.",
  en: "Discover the opportunities your business has to grow with technology. Answer a few questions and get a personalized recommendation, completely free.",
};

export const DIAGNOSIS_START_EVENT = "diagnosis:start";

/** Desde dónde se abre el diagnóstico; viaja a la analítica como `source`. */
export type DiagnosisSource = "seccion" | "flotante";

export interface DiagnosisStartDetail {
  source: DiagnosisSource;
  /** Solo desde el botón flotante: muestra el último resultado de la visita. */
  showLastResult?: boolean;
}

/**
 * Abre la ventana única del diagnóstico (`DiagnosisDialog`). Es un evento del
 * `window` y no props: quien lo dispara (sección o botón flotante) y la
 * ventana viven en ramas distintas de la página. No desplaza la página.
 */
export function requestDiagnosis(detail: DiagnosisStartDetail): void {
  window.dispatchEvent(new CustomEvent<DiagnosisStartDetail>(DIAGNOSIS_START_EVENT, { detail }));
}
