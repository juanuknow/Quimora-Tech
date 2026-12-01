import { BUSINESS_OPTIONS, type BusinessId } from "./diagnosis";
import { getService, type ServiceId } from "./services-data";
import { getPlans } from "./pricing-data";
import { whatsappHref } from "./site";
import type { Locale, Localized } from "./i18n";

/**
 * Motor del Diagnóstico Digital Gratuito: reglas fijas, sin React ni DOM.
 *
 * Fuente: `specs/001-diagnostico-captacion/spec.md` ("Reglas de recomendación")
 * y `contracts/diagnosis-engine.md`. La misma combinación de respuestas produce
 * siempre el mismo resultado; el contenido de cada servicio ("cómo trabajaría"
 * y beneficios) se lee del catálogo publicado, nunca se escribe aquí.
 *
 * Las reglas trabajan solo con identificadores; el idioma (`locale`) decide
 * únicamente los textos de salida (`ENGINE_COPY`). Una misma combinación de
 * respuestas recomienda lo mismo en español y en inglés.
 *
 * Los textos redactados en este archivo (resúmenes, explicaciones, próximos
 * pasos y motivos) requieren la aprobación del responsable antes de publicarse
 * (`validation.md` §2).
 */

/* ============================ Respuestas ============================ */

export type SituationId = "S1" | "S2" | "S3" | "S4" | "S5";
export type NeedId = "N1" | "N2" | "N3" | "N4" | "N5" | "N6" | "N7";
export type GoalId = "O1" | "O2" | "O3" | "O4" | "O5";
export type PriorityId = "P1" | "P2" | "P3" | "P4";

/** Opción de una pregunta. Sin icono: la interfaz lo añade (`UiAnswerOption`). */
export interface AnswerOption<T extends string> {
  id: T;
  label: string;
}

/** Máximo de opciones elegibles en las preguntas de necesidades y objetivos. */
export const MAX_SELECTIONS = 3;

export interface CompleteAnswers {
  business: BusinessId;
  situation: SituationId;
  /** De 1 a `MAX_SELECTIONS`, sin repetir y en el orden en que se eligieron. */
  needs: readonly NeedId[];
  /** De 1 a `MAX_SELECTIONS`, sin repetir y en el orden en que se eligieron. */
  goals: readonly GoalId[];
  priority: PriorityId;
}

/** Orden de las opciones de cada pregunta; no depende del idioma. */
export const SITUATION_IDS: readonly SituationId[] = ["S1", "S2", "S3", "S4", "S5"];
export const NEED_IDS: readonly NeedId[] = ["N1", "N2", "N3", "N4", "N5", "N6", "N7"];
export const GOAL_IDS: readonly GoalId[] = ["O1", "O2", "O3", "O4", "O5"];
export const PRIORITY_IDS: readonly PriorityId[] = ["P1", "P2", "P3", "P4"];

const ANSWER_LABELS: Localized<{
  situation: Record<SituationId, string>;
  need: Record<NeedId, string>;
  goal: Record<GoalId, string>;
  priority: Record<PriorityId, string>;
}> = {
  es: {
    situation: {
      S1: "No tengo página web",
      S2: "Solo uso redes sociales o WhatsApp",
      S3: "Tengo una web, pero no me trae clientes",
      S4: "Tengo una web y quiero renovarla",
      S5: "Ya vendo por internet",
    },
    need: {
      N1: "Que más clientes me encuentren",
      N2: "Vender mis productos por internet",
      N3: "Recibir reservas o citas sin hacerlo a mano",
      N4: "Controlar mi inventario o existencias",
      N5: "Ordenar mis ventas, caja y cotizaciones",
      N6: "Ahorrar tiempo automatizando tareas",
      N7: "Dar una imagen más profesional",
    },
    goal: {
      O1: "Conseguir más clientes o contactos",
      O2: "Vender en línea",
      O3: "Llenar mi agenda de reservas o citas",
      O4: "Operar con más orden y menos trabajo manual",
      O5: "Fortalecer mi marca",
    },
    priority: {
      P1: "Lo antes posible",
      P2: "Este mes",
      P3: "En los próximos 2 meses",
      P4: "Solo estoy investigando",
    },
  },
  en: {
    situation: {
      S1: "I don't have a website",
      S2: "I only use social media or WhatsApp",
      S3: "I have a website, but it doesn't bring me customers",
      S4: "I have a website and want to redesign it",
      S5: "I already sell online",
    },
    need: {
      N1: "Help more customers find me",
      N2: "Sell my products online",
      N3: "Take bookings or appointments without doing it by hand",
      N4: "Keep track of my inventory or stock",
      N5: "Organize my sales, cash and quotes",
      N6: "Save time by automating tasks",
      N7: "Look more professional",
    },
    goal: {
      O1: "Get more customers or leads",
      O2: "Sell online",
      O3: "Fill my calendar with bookings or appointments",
      O4: "Run my business with more order and less manual work",
      O5: "Strengthen my brand",
    },
    priority: {
      P1: "As soon as possible",
      P2: "This month",
      P3: "In the next 2 months",
      P4: "I'm just researching",
    },
  },
};

function localizedOptions<T extends string>(
  ids: readonly T[],
  pick: (labels: (typeof ANSWER_LABELS)[Locale]) => Record<T, string>,
): Localized<readonly AnswerOption<T>[]> {
  const build = (locale: Locale) =>
    ids.map((id) => ({ id, label: pick(ANSWER_LABELS[locale])[id] }));
  return { es: build("es"), en: build("en") };
}

export const SITUATION_OPTIONS = localizedOptions(SITUATION_IDS, (l) => l.situation);
export const NEED_OPTIONS = localizedOptions(NEED_IDS, (l) => l.need);
export const GOAL_OPTIONS = localizedOptions(GOAL_IDS, (l) => l.goal);
export const PRIORITY_OPTIONS = localizedOptions(PRIORITY_IDS, (l) => l.priority);

/* ============================ Recomendación ============================ */

export type PrimaryRule = "R-P1" | "R-P2" | "R-P3" | "R-P4" | "R-P5" | "R-P6" | "R-P7" | "R-P8";
export type ComplementRule = "R-KN" | "R-K1" | "R-K2" | "R-K3" | "R-K4";
export type NextStepRule = "R-N1" | "R-N2" | "R-N3" | "R-N4";

export interface Complement {
  rule: ComplementRule;
  kind: "service" | "plan-component";
  /** Solo si `kind` es `"service"`. */
  serviceId?: ServiceId;
  /** Solo si `kind` es `"plan-component"`: textos del plan publicado. */
  planComponents?: readonly string[];
  /** Motivo visible, redactado a partir de las respuestas. */
  reason: string;
}

/** Qué atiende cada opción marcada; `solution` es `null` si se revisa en la asesoría (R-C3). */
export interface CoverageItem {
  kind: "need" | "goal";
  label: string;
  solution: string | null;
}

export interface Recommendation {
  primaryRule: PrimaryRule;
  primary: ServiceId;
  complements: readonly Complement[];
  situationSummary: string;
  needLabels: readonly string[];
  coverage: readonly CoverageItem[];
  howItWorks: string;
  benefits: readonly string[];
  explanation: string;
  /** Una frase de como máximo 200 caracteres; es la que va en el mensaje de WhatsApp. */
  shortExplanation: string;
  nextStepRule: NextStepRule;
  nextStep: string;
  /** Siempre `null` mientras no haya una correspondencia servicio–plazo aprobada (FR-018b). */
  deliveryTime: null;
}

/** Servicios que el diagnóstico puede recomendar como principal (tabla R-P). */
export const PRIMARY_SERVICES: readonly ServiceId[] = [
  "landing-pages",
  "sitios-corporativos",
  "tiendas-online",
  "reservas-citas",
  "inventario",
  "ventas-caja",
  "automatizacion",
];

/** Servicios que dan presencia web propia: sin ninguno de ellos aplica R-K1. */
const WEB_SERVICES: readonly ServiceId[] = [
  "landing-pages",
  "sitios-corporativos",
  "tiendas-online",
];

const SALES_SYSTEMS: readonly ServiceId[] = ["tiendas-online", "inventario", "ventas-caja"];

/** Servicios que hacen avanzar cada objetivo; deciden la principal (R-C6) y la cobertura. */
const GOAL_SERVICES: Record<GoalId, readonly ServiceId[]> = {
  O1: WEB_SERVICES,
  O2: ["tiendas-online"],
  O3: ["reservas-citas"],
  O4: ["inventario", "ventas-caja", "automatizacion"],
  O5: ["sitios-corporativos"],
};

/** R-C4: las necesidades secundarias (hasta dos) siempre caben, y queda un lugar más. */
const MAX_COMPLEMENTS = 3;

/* ---------- Redacción según el tipo de negocio (R-C5) ---------- */

/** Qué agenda el negocio: reservas (restaurante, cafetería), citas (clínica, abogado, inmobiliaria) o ambas. */
type BookingKind = "reservas" | "citas" | "ambas";

function bookingKind(business: BusinessId): BookingKind {
  if (business === "restaurante" || business === "cafeteria") return "reservas";
  if (business === "clinica" || business === "abogado" || business === "inmobiliaria")
    return "citas";
  return "ambas";
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Componentes del plan Emprendedor que respaldan R-K2 (fuente: `pricing-data.ts`). */
const CATALOG_FEATURE = "Catálogo de productos o servicios";
const WHATSAPP_FEATURE = "Enlace directo a WhatsApp";

type Explanation = { explanation: string; shortExplanation: string };

/* ---------- Textos por idioma (pendientes de aprobación, validation.md §2) ---------- */

const es = {
  businessPhrase: {
    "tienda-fisica": "tu tienda",
    "tienda-online": "tu tienda online",
    restaurante: "tu restaurante",
    cafeteria: "tu cafetería",
    clinica: "tu clínica",
    abogado: "tu despacho",
    inmobiliaria: "tu inmobiliaria",
    empresa: "tu empresa",
    otro: "tu negocio",
  } satisfies Record<BusinessId, string>,
  /** Lo que el negocio agenda, en plural ("tu agenda de …") y como nombre del sistema. */
  booking: {
    reservas: { plural: "reservas", system: "reservas" },
    citas: { plural: "citas", system: "citas" },
    ambas: { plural: "reservas o citas", system: "reservas o citas" },
  } satisfies Record<BookingKind, { plural: string; system: string }>,
  /** "a", "a y b", "a, b y c". */
  joinList: (items: readonly string[]): string => {
    if (items.length < 2) return items.join("");
    return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
  },
  /** Une los componentes del plan en un solo nombre: "A con b". */
  componentJoiner: " con ",
  reasons: {
    alsoNeed: (need: string) => `También marcaste como necesidad: ${need}`,
    noWeb: "Aún no tienes web y tu objetivo exige que los clientes te encuentren y te escriban",
    catalog:
      "Quieres vender en línea; el catálogo con pedidos por WhatsApp es el primer paso sin montar una tienda completa",
    booking: (plural: string) => `Tu objetivo es llenar tu agenda de ${plural}`,
    integrations:
      "Ya vendes por internet: conectar lo que ya usas (pagos, envíos o tu sistema) evita duplicar trabajo",
  },
  situationSentence: {
    S1: (neg: string) => `${capitalize(neg)} todavía no tiene página web propia.`,
    S2: (neg: string) =>
      `${capitalize(neg)} se apoya solo en redes sociales o WhatsApp, sin una web propia.`,
    S3: (neg: string) =>
      `${capitalize(neg)} ya tiene una página web, pero hoy no le está trayendo clientes.`,
    S4: (neg: string) => `${capitalize(neg)} ya tiene una página web y quieres renovarla.`,
    S5: (neg: string) => `${capitalize(neg)} ya vende por internet.`,
  } satisfies Record<SituationId, (neg: string) => string>,
  explain: (a: CompleteAnswers, rule: PrimaryRule, bookingSystem: string): Explanation => {
    switch (rule) {
      case "R-P1":
        return a.situation === "S4"
          ? {
              explanation:
                "Como quieres renovar tu web, te recomendamos un sitio corporativo nuevo que reemplace al actual y presente tu negocio con claridad, con buenas prácticas de SEO desde el diseño.",
              shortExplanation:
                "Un sitio corporativo nuevo reemplaza la web actual y presenta el negocio con claridad.",
            }
          : {
              explanation:
                "Como quieres fortalecer tu marca, un sitio corporativo presenta tu negocio de forma profesional y explica lo que haces sin que tengas que repetirlo.",
              shortExplanation:
                "Un sitio corporativo presenta el negocio de forma profesional y fortalece la marca.",
            };
      case "R-P2":
        return a.situation === "S3"
          ? {
              explanation:
                "Tu web actual no te trae clientes: una landing page nueva, enfocada en una sola acción —que el visitante te escriba, agende o compre—, puede reemplazarla.",
              shortExplanation:
                "Una landing page nueva, enfocada en una sola acción, reemplaza la web que no trae clientes.",
            }
          : {
              explanation:
                "Una landing page se enfoca en una sola acción: que el visitante te escriba, agende o compre, sin distracciones.",
              shortExplanation:
                "Una landing page se enfoca en una sola acción: que el visitante escriba, agende o compre.",
            };
      case "R-P3":
        return a.situation === "S5"
          ? {
              explanation:
                "Ya vendes por internet; una tienda online propia te da un canal de venta tuyo, sin depender solo de las redes sociales o de terceros.",
              shortExplanation:
                "Una tienda propia da un canal de venta sin depender solo de redes sociales o terceros.",
            }
          : {
              explanation:
                "Una tienda online te permite vender las 24 horas con catálogo, carrito y pagos en línea, sin depender solo de las redes sociales.",
              shortExplanation:
                "Una tienda online permite vender las 24 horas con catálogo, carrito y pagos en línea.",
            };
      case "R-P4":
        return {
          explanation: `Con un sistema de ${bookingSystem}, tus clientes agendan solos a cualquier hora: menos llamadas y menos cruces de horario.`,
          shortExplanation: `Un sistema de ${bookingSystem} permite que los clientes agenden solos a cualquier hora.`,
        };
      case "R-P5":
        return {
          explanation:
            "Un sistema de inventario te muestra tus existencias y movimientos en tiempo real, sin hojas de cálculo sueltas.",
          shortExplanation:
            "Un sistema de inventario muestra existencias y movimientos en tiempo real.",
        };
      case "R-P6":
        return {
          explanation:
            "Un sistema de control de ventas, caja y cotizaciones reúne todo en un solo lugar y reduce el trabajo manual y el margen de error.",
          shortExplanation:
            "Un sistema de ventas, caja y cotizaciones reúne todo en un solo lugar.",
        };
      case "R-P7":
        return {
          explanation:
            "La automatización hace que las tareas repetitivas se hagan solas: menos errores manuales y más tiempo para vender.",
          shortExplanation: "La automatización hace que las tareas repetitivas se hagan solas.",
        };
      case "R-P8":
        return {
          explanation:
            "Un sitio corporativo a medida proyecta una imagen profesional y explica tu negocio sin que tengas que repetirlo.",
          shortExplanation:
            "Un sitio corporativo a medida proyecta una imagen profesional del negocio.",
        };
    }
  },
  orderNote: {
    firstMarked: " La ponemos primero porque es lo que marcaste como más importante.",
    closerToGoals: " La ponemos primero porque es la que más te acerca a tus objetivos.",
  },
  nextStep: {
    P1: "Hablar con un asesor para definir el alcance, la inversión y una fecha de inicio cercana.",
    P2: "Hablar con un asesor para definir el alcance y la inversión y planificar el inicio este mes.",
    P3: "Hablar con un asesor para definir el alcance y la inversión y preparar el proyecto con tiempo.",
    P4: "Resolver dudas con un asesor, sin compromiso, para comparar opciones antes de decidir.",
  } satisfies Record<PriorityId, string>,
  pendingGoals: (count: number, list: string) =>
    ` En la asesoría revisaremos también ${count > 1 ? "tus objetivos" : "tu objetivo"}: ${list}.`,
  /** FR-018a: la inversión se define con el asesor, nunca en el diagnóstico. */
  investmentNote:
    "La inversión se define con el asesor por WhatsApp, una vez conocido el alcance real del proyecto.",
  goalsLead: (count: number): string => (count > 1 ? "Tus objetivos" : "Tu objetivo"),
  message: {
    greeting:
      "Hola, Quimora Tech. Acabo de completar el Diagnóstico Digital Gratuito en su página web.",
    business: "Tipo de negocio",
    situation: "Situación digital actual",
    needs: (count: number): string => (count > 1 ? "Necesidades, en orden" : "Principal necesidad"),
    goals: (count: number): string => (count > 1 ? "Objetivos" : "Objetivo"),
    priority: "Prioridad",
    solution: "Solución recomendada",
    benefits: "Beneficios:",
    complements: "Complementos:",
    noComplements: "- ninguno adicional",
    why: "Por qué",
    nextStep: "Próximo paso",
    closing:
      "Me gustaría recibir asesoría personalizada para implementar esta solución en mi negocio. ¡Gracias!",
  },
};

const ENGINE_COPY: Localized<typeof es> = {
  es,
  en: {
    businessPhrase: {
      "tienda-fisica": "your store",
      "tienda-online": "your online store",
      restaurante: "your restaurant",
      cafeteria: "your café",
      clinica: "your clinic",
      abogado: "your practice",
      inmobiliaria: "your real estate agency",
      empresa: "your company",
      otro: "your business",
    },
    booking: {
      reservas: { plural: "reservations", system: "reservation" },
      citas: { plural: "appointments", system: "appointment" },
      ambas: { plural: "bookings or appointments", system: "booking or appointment" },
    },
    /** "a", "a and b", "a, b and c". */
    joinList: (items: readonly string[]): string => {
      if (items.length < 2) return items.join("");
      return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
    },
    componentJoiner: " with ",
    reasons: {
      alsoNeed: (need: string) => `You also selected this need: ${need}`,
      noWeb:
        "You don't have a website yet, and your goal requires customers to find you and message you",
      catalog:
        "You want to sell online; a catalog with WhatsApp ordering is the first step without building a full store",
      booking: (plural: string) => `Your goal is to fill your calendar with ${plural}`,
      integrations:
        "You already sell online: connecting what you already use (payments, shipping or your system) avoids duplicate work",
    },
    situationSentence: {
      S1: (neg: string) => `${capitalize(neg)} doesn't have its own website yet.`,
      S2: (neg: string) =>
        `${capitalize(neg)} relies only on social media or WhatsApp, without its own website.`,
      S3: (neg: string) =>
        `${capitalize(neg)} already has a website, but it isn't bringing in customers today.`,
      S4: (neg: string) => `${capitalize(neg)} already has a website and you want to redesign it.`,
      S5: (neg: string) => `${capitalize(neg)} already sells online.`,
    },
    explain: (a: CompleteAnswers, rule: PrimaryRule, bookingSystem: string): Explanation => {
      switch (rule) {
        case "R-P1":
          return a.situation === "S4"
            ? {
                explanation:
                  "Since you want to redesign your website, we recommend a new business website that replaces the current one and presents your business clearly, with SEO best practices built into the design.",
                shortExplanation:
                  "A new business website replaces the current one and presents the business clearly.",
              }
            : {
                explanation:
                  "Since you want to strengthen your brand, a business website presents your business professionally and explains what you do so you don't have to repeat it.",
                shortExplanation:
                  "A business website presents the business professionally and strengthens the brand.",
              };
        case "R-P2":
          return a.situation === "S3"
            ? {
                explanation:
                  "Your current website isn't bringing you customers: a new landing page focused on a single action (getting the visitor to message you, book or buy) can replace it.",
                shortExplanation:
                  "A new landing page focused on a single action replaces the website that isn't bringing in customers.",
              }
            : {
                explanation:
                  "A landing page focuses on a single action: getting the visitor to message you, book or buy, with no distractions.",
                shortExplanation:
                  "A landing page focuses on a single action: getting the visitor to message, book or buy.",
              };
        case "R-P3":
          return a.situation === "S5"
            ? {
                explanation:
                  "You already sell online; your own online store gives you a sales channel of your own, without relying only on social media or third parties.",
                shortExplanation:
                  "Your own store gives you a sales channel without relying only on social media or third parties.",
              }
            : {
                explanation:
                  "An online store lets you sell around the clock with a catalog, cart and online payments, without relying only on social media.",
                shortExplanation:
                  "An online store lets you sell around the clock with a catalog, cart and online payments.",
              };
        case "R-P4":
          return {
            explanation: `With a ${bookingSystem} system, your customers book on their own at any hour: fewer calls and fewer scheduling conflicts.`,
            shortExplanation: `A ${bookingSystem} system lets customers book on their own at any hour.`,
          };
        case "R-P5":
          return {
            explanation:
              "An inventory system shows your stock and movements in real time, without scattered spreadsheets.",
            shortExplanation: "An inventory system shows stock and movements in real time.",
          };
        case "R-P6":
          return {
            explanation:
              "A sales, cash and quote management system brings everything together in one place and reduces manual work and errors.",
            shortExplanation:
              "A sales, cash and quote system brings everything together in one place.",
          };
        case "R-P7":
          return {
            explanation:
              "Automation makes repetitive tasks run on their own: fewer manual errors and more time to sell.",
            shortExplanation: "Automation makes repetitive tasks run on their own.",
          };
        case "R-P8":
          return {
            explanation:
              "A custom business website projects a professional image and explains your business so you don't have to repeat it.",
            shortExplanation:
              "A custom business website projects a professional image of the business.",
          };
      }
    },
    orderNote: {
      firstMarked: " We put it first because it's what you marked as most important.",
      closerToGoals: " We put it first because it's the one that brings you closest to your goals.",
    },
    nextStep: {
      P1: "Talk with an advisor to define the scope, the investment and a start date soon.",
      P2: "Talk with an advisor to define the scope and the investment and plan to start this month.",
      P3: "Talk with an advisor to define the scope and the investment and prepare the project ahead of time.",
      P4: "Get your questions answered by an advisor, with no commitment, to compare options before deciding.",
    },
    pendingGoals: (count: number, list: string) =>
      ` In the consultation we'll also review ${count > 1 ? "your goals" : "your goal"}: ${list}.`,
    investmentNote:
      "The investment is defined with the advisor on WhatsApp, once the real scope of the project is known.",
    goalsLead: (count: number) => (count > 1 ? "Your goals" : "Your goal"),
    message: {
      greeting: "Hi, Quimora Tech. I just completed the Free Digital Assessment on your website.",
      business: "Business type",
      situation: "Current digital situation",
      needs: (count: number) => (count > 1 ? "Needs, in order" : "Main need"),
      goals: (count: number) => (count > 1 ? "Goals" : "Goal"),
      priority: "Priority",
      solution: "Recommended solution",
      benefits: "Benefits:",
      complements: "Add-ons:",
      noComplements: "- none",
      why: "Why",
      nextStep: "Next step",
      closing:
        "I'd like to receive personalized advice to implement this solution in my business. Thank you!",
    },
  },
};

function labelOf<T extends string>(options: readonly AnswerOption<T>[], id: T): string {
  const option = options.find((o) => o.id === id);
  if (!option) throw new Error(`Opción desconocida: ${id}`);
  return option.label;
}

export function businessLabel(id: BusinessId, locale: Locale): string {
  const option = BUSINESS_OPTIONS[locale].find((o) => o.id === id);
  if (!option) throw new Error(`Tipo de negocio desconocido: ${id}`);
  return option.label;
}

/* ---------- R-P: solución principal ---------- */

interface SolvedNeed {
  need: NeedId;
  rule: PrimaryRule;
  id: ServiceId;
}

function solveNeed(need: NeedId, a: CompleteAnswers): { rule: PrimaryRule; id: ServiceId } {
  switch (need) {
    case "N1":
      if (a.situation === "S4" || a.goals.includes("O5")) {
        return { rule: "R-P1", id: "sitios-corporativos" };
      }
      // Con N7 ya se propone un sitio corporativo, que también atiende N1: no se suman dos webs.
      return a.needs.includes("N7")
        ? { rule: "R-P8", id: "sitios-corporativos" }
        : { rule: "R-P2", id: "landing-pages" };
    case "N2":
      return { rule: "R-P3", id: "tiendas-online" };
    case "N3":
      return { rule: "R-P4", id: "reservas-citas" };
    case "N4":
      return { rule: "R-P5", id: "inventario" };
    case "N5":
      return { rule: "R-P6", id: "ventas-caja" };
    case "N6":
      return { rule: "R-P7", id: "automatizacion" };
    case "N7":
      return { rule: "R-P8", id: "sitios-corporativos" };
  }
}

/**
 * R-C6: entre las soluciones de las necesidades marcadas, la que atiende más
 * objetivos; a igualdad, la que se marcó primero. Solo reordena lo que el
 * visitante pidió: nunca introduce como principal otra solución (FR-015c).
 */
function pickPrimary(solved: readonly SolvedNeed[], goals: readonly GoalId[]): SolvedNeed {
  const score = (id: ServiceId) => goals.filter((g) => GOAL_SERVICES[g].includes(id)).length;
  return solved.reduce((best, s) => (score(s.id) > score(best.id) ? s : best));
}

/* ---------- R-K: complementos ---------- */

/**
 * Componentes del plan Emprendedor que respaldan R-K2, leídos del plan
 * publicado en `pricing-data.ts`. Se ubican por su texto en español (la
 * fuente) y se devuelven con el texto del idioma pedido, que ocupa la misma
 * posición en la lista del plan.
 */
function emprendedorComponents(locale: Locale): readonly string[] {
  const findAdds = (l: Locale): readonly string[] =>
    getPlans(l).find((p) => p.id === "Emprendedor")?.adds ?? [];
  const source = findAdds("es");
  const localized = findAdds(locale);
  const positions = [CATALOG_FEATURE, WHATSAPP_FEATURE].map((f) => source.indexOf(f));
  if (positions.some((i) => i === -1 || localized[i] === undefined)) {
    throw new Error("El plan Emprendedor ya no publica los componentes que respaldan R-K2");
  }
  return positions.map((i) => localized[i]);
}

function pickComplements(
  a: CompleteAnswers,
  primary: ServiceId,
  solved: readonly SolvedNeed[],
  locale: Locale,
): Complement[] {
  const t = ENGINE_COPY[locale];
  const solutions = solved.map((s) => s.id);
  const candidates: Complement[] = solved
    .filter((s) => s.id !== primary)
    .map((s) => ({
      rule: "R-KN",
      kind: "service",
      serviceId: s.id,
      reason: t.reasons.alsoNeed(lowerFirst(labelOf(NEED_OPTIONS[locale], s.need))),
    }));
  if (
    !solutions.some((id) => WEB_SERVICES.includes(id)) &&
    (a.situation === "S1" || a.situation === "S2") &&
    a.goals.some((g) => g === "O1" || g === "O2" || g === "O3")
  ) {
    candidates.push({
      rule: "R-K1",
      kind: "service",
      serviceId: "landing-pages",
      reason: t.reasons.noWeb,
    });
  }
  if (a.goals.includes("O2") && !solutions.includes("tiendas-online") && a.situation !== "S5") {
    candidates.push({
      rule: "R-K2",
      kind: "plan-component",
      planComponents: emprendedorComponents(locale),
      reason: t.reasons.catalog,
    });
  }
  if (a.goals.includes("O3") && !solutions.includes("reservas-citas")) {
    candidates.push({
      rule: "R-K3",
      kind: "service",
      serviceId: "reservas-citas",
      reason: t.reasons.booking(t.booking[bookingKind(a.business)].plural),
    });
  }
  if (a.situation === "S5" && solutions.some((id) => SALES_SYSTEMS.includes(id))) {
    candidates.push({
      rule: "R-K4",
      kind: "service",
      serviceId: "integraciones-api",
      reason: t.reasons.integrations,
    });
  }
  // R-C4: como máximo tres, sin repetir la principal ni repetirse entre sí.
  const chosen: Complement[] = [];
  for (const c of candidates) {
    if (chosen.length === MAX_COMPLEMENTS) break;
    if (c.kind === "service" && c.serviceId === primary) continue;
    if (chosen.some((x) => complementKey(x) === complementKey(c))) continue;
    chosen.push(c);
  }
  return chosen;
}

const complementKey = (c: Complement) =>
  c.kind === "service" ? `s:${c.serviceId}` : `p:${(c.planComponents ?? []).join("|")}`;

/** Nombre visible de un complemento (servicio del catálogo o componentes de plan). */
export function complementTitle(c: Complement, locale: Locale): string {
  if (c.kind === "service" && c.serviceId) return getService(c.serviceId, locale).title;
  const [first, ...rest] = c.planComponents ?? [];
  return [first, ...rest.map(lowerFirst)].join(ENGINE_COPY[locale].componentJoiner);
}

/* ---------- Cobertura y orden ---------- */

/** Solución que atiende un objetivo, o `null` si queda para la asesoría (R-C3). */
function goalSolution(
  goal: GoalId,
  primary: ServiceId,
  complements: readonly Complement[],
  locale: Locale,
): string | null {
  const services = [
    primary,
    ...complements.flatMap((c) => (c.kind === "service" && c.serviceId ? [c.serviceId] : [])),
  ];
  const match = services.find((id) => GOAL_SERVICES[goal].includes(id));
  if (match) return getService(match, locale).title;
  const catalog = goal === "O2" ? complements.find((c) => c.rule === "R-K2") : undefined;
  return catalog ? complementTitle(catalog, locale) : null;
}

function buildCoverage(
  a: CompleteAnswers,
  solved: readonly SolvedNeed[],
  primary: ServiceId,
  complements: readonly Complement[],
  locale: Locale,
): CoverageItem[] {
  return [
    ...solved.map(
      (s): CoverageItem => ({
        kind: "need",
        label: labelOf(NEED_OPTIONS[locale], s.need),
        solution: getService(s.id, locale).title,
      }),
    ),
    ...a.goals.map(
      (goal): CoverageItem => ({
        kind: "goal",
        label: labelOf(GOAL_OPTIONS[locale], goal),
        solution: goalSolution(goal, primary, complements, locale),
      }),
    ),
  ];
}

/** Con varias soluciones, dice por qué esta va primero (R-C6). */
function orderNote(solved: readonly SolvedNeed[], primary: ServiceId, locale: Locale): string {
  if (new Set(solved.map((s) => s.id)).size < 2) return "";
  const note = ENGINE_COPY[locale].orderNote;
  return primary === solved[0].id ? note.firstMarked : note.closerToGoals;
}

const NEXT_STEP_RULE: Record<PriorityId, NextStepRule> = {
  P1: "R-N1",
  P2: "R-N2",
  P3: "R-N3",
  P4: "R-N4",
};

/* ---------- API ---------- */

/** Recomendación integral determinista (FR-014 a FR-018b), con los textos en `locale`. */
export function recommend(a: CompleteAnswers, locale: Locale): Recommendation {
  const t = ENGINE_COPY[locale];
  const solved = a.needs.map((need): SolvedNeed => ({ need, ...solveNeed(need, a) }));
  const { rule, id: primary } = pickPrimary(solved, a.goals);
  const complements = pickComplements(a, primary, solved, locale);
  const service = getService(primary, locale);
  const neg = t.businessPhrase[a.business];
  const goalLabels = a.goals.map((g) => lowerFirst(labelOf(GOAL_OPTIONS[locale], g)));
  const { explanation, shortExplanation } = t.explain(
    a,
    rule,
    t.booking[bookingKind(a.business)].system,
  );
  const coverage = buildCoverage(a, solved, primary, complements, locale);
  const pending = coverage
    .filter((item) => item.kind === "goal" && item.solution === null)
    .map((item) => lowerFirst(item.label));
  const pendingGoals =
    pending.length > 0 ? t.pendingGoals(pending.length, t.joinList(pending)) : "";

  return {
    primaryRule: rule,
    primary,
    complements,
    situationSummary: `${t.situationSentence[a.situation](neg)} ${t.goalsLead(goalLabels.length)}: ${t.joinList(goalLabels)}.`,
    needLabels: a.needs.map((n) => labelOf(NEED_OPTIONS[locale], n)),
    coverage,
    howItWorks: service.longDescription ?? service.body,
    benefits: service.benefits ?? [],
    explanation: `${explanation}${orderNote(solved, primary, locale)}`,
    shortExplanation,
    nextStepRule: NEXT_STEP_RULE[a.priority],
    nextStep: `${t.nextStep[a.priority]}${pendingGoals} ${t.investmentNote}`,
    deliveryTime: null,
  };
}

/** Etiquetas de las cinco respuestas, en el orden del cuestionario. */
export function answerLabels(
  a: CompleteAnswers,
  locale: Locale,
): {
  business: string;
  situation: string;
  needs: readonly string[];
  goals: readonly string[];
  priority: string;
} {
  return {
    business: businessLabel(a.business, locale),
    situation: labelOf(SITUATION_OPTIONS[locale], a.situation),
    needs: a.needs.map((n) => labelOf(NEED_OPTIONS[locale], n)),
    goals: a.goals.map((g) => labelOf(GOAL_OPTIONS[locale], g)),
    priority: labelOf(PRIORITY_OPTIONS[locale], a.priority),
  };
}

/* ============================ Mensaje de WhatsApp ============================ */

/** Límite del texto del mensaje y del enlace codificado (FR-022b). */
export const MESSAGE_MAX_CHARS = 2000;

export interface WhatsAppMessage {
  text: string;
  href: string;
  /** `true` si se limitaron o retiraron los beneficios para respetar el límite (FR-022b). */
  reduced: boolean;
}

/**
 * Mensaje prellenado para "Continuar por WhatsApp" y "Copiar mensaje"
 * (`contracts/whatsapp-message.md`), en el idioma del visitante. Se compone
 * solo con las respuestas y la recomendación; nunca incluye precios, plazos ni
 * datos personales. `rec` debe haberse generado con el mismo `locale`.
 *
 * `forceFull` desactiva la reducción; solo lo usa la verificación exhaustiva.
 */
export function buildWhatsAppMessage(
  a: CompleteAnswers,
  rec: Recommendation,
  locale: Locale,
  opts: { forceFull?: boolean } = {},
): WhatsAppMessage {
  const m = ENGINE_COPY[locale].message;
  const labels = answerLabels(a, locale);
  const compose = (benefits: readonly string[]) =>
    [
      m.greeting,
      "",
      `${m.business}: ${labels.business}.`,
      `${m.situation}: ${labels.situation}.`,
      `${m.needs(labels.needs.length)}: ${labels.needs.join("; ")}.`,
      `${m.goals(labels.goals.length)}: ${labels.goals.join("; ")}.`,
      `${m.priority}: ${labels.priority}.`,
      "",
      `${m.solution}: ${getService(rec.primary, locale).title}.`,
      ...(benefits.length > 0 ? [m.benefits, ...benefits.map((b) => `- ${b}`)] : []),
      m.complements,
      ...(rec.complements.length > 0
        ? rec.complements.map((c) =>
            // El motivo de R-KN solo repetiría la línea de necesidades.
            c.rule === "R-KN"
              ? `- ${complementTitle(c, locale)}.`
              : `- ${complementTitle(c, locale)}: ${c.reason}.`,
          )
        : [m.noComplements]),
      `${m.why}: ${rec.shortExplanation}`,
      `${m.nextStep}: ${rec.nextStep}`,
      "",
      m.closing,
    ].join("\n");

  let text = compose(rec.benefits);
  let reduced = false;
  // Lo marcado por el visitante y las soluciones valen más que los beneficios: estos ceden primero.
  for (const count of [3, 0]) {
    if (opts.forceFull || whatsappHref(text).length <= MESSAGE_MAX_CHARS) break;
    text = compose(rec.benefits.slice(0, count));
    reduced = true;
  }
  return { text, href: whatsappHref(text), reduced };
}
