import { SplitMask } from "./SplitMask";
import { Sparkles, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { SolutionsCatalog } from "./SolutionsCatalog";
import { SolutionsVisual } from "./SolutionsVisual";
import { LIGHT_RING, whatsappHref, trackEvent } from "../lib/site";
import { useLocale, type Localized } from "../lib/i18n";
import { NewTabHint } from "./NewTabHint";

/* ============================ Data ============================ */

const es = {
  eyebrow: "Servicios",
  title: "Páginas web y tiendas online hechas para vender",
  intro:
    "Presenta tu negocio con una página web, recibe pedidos por WhatsApp con un catálogo o habilita pagos en línea con una tienda. Trabajamos desde Cali para toda Colombia.",
  custom:
    "Si necesitas un sistema de gestión o conectar herramientas, evaluamos ese desarrollo a medida por separado.",
  /** Compromisos del proceso, no métricas de trayectoria. */
  capabilities: [
    "Del diseño al despliegue",
    "Diseño adaptado al alcance",
    "Soporte según la propuesta",
  ] as readonly string[],
  closingTitle: "Cuéntanos tu idea y desarrollamos la solución tecnológica que tu negocio necesita",
  closingBody:
    "No importa si ya tienes claro qué quieres o apenas es una idea suelta: lo aterrizamos contigo y te decimos qué se puede construir, en cuánto tiempo y con qué inversión.",
  whatsappMessage: "Hola, quiero una página web o tienda online para mi negocio",
  whatsappCta: "Escribir por WhatsApp",
  quoteCta: "Solicitar cotización",
  footnote: "Asesoría inicial sin costo · Te respondemos en menos de 24 horas",
};

const COPY: Localized<typeof es> = {
  es,
  en: {
    eyebrow: "Services",
    title: "Websites and online stores built to sell",
    intro:
      "Showcase your business with a website, take WhatsApp orders with a catalog or accept online payments with a store. We work from Cali for clients across Colombia.",
    custom:
      "If you need a management system or want to connect tools, we scope that custom development separately.",
    capabilities: [
      "From design to deployment",
      "Design fitted to scope",
      "Support per the proposal",
    ],
    closingTitle: "Tell us your idea and we'll build the technology solution your business needs",
    closingBody:
      "Whether you already know exactly what you want or it's just a rough idea, we'll shape it with you and tell you what can be built, how long it will take and what it will cost.",
    whatsappMessage: "Hi, I'd like a website or online store for my business",
    whatsappCta: "Message us on WhatsApp",
    quoteCta: "Request a quote",
    footnote: "Free initial consultation · We reply in under 24 hours",
  },
};

/** Rejilla técnica de fondo, atenuada hacia los bordes con una máscara radial. */
const GRID_LINE = "rgba(255,255,255,0.05)";
const GRID_MASK = "radial-gradient(ellipse at center, black 35%, transparent 75%)";
const GRID_STYLE: CSSProperties = {
  backgroundImage: `linear-gradient(to right, ${GRID_LINE} 1px, transparent 1px), linear-gradient(to bottom, ${GRID_LINE} 1px, transparent 1px)`,
  backgroundSize: "64px 64px",
  maskImage: GRID_MASK,
  WebkitMaskImage: GRID_MASK,
};

/* ============================ Section ============================ */

/**
 * Bloque centrado en sitios web y tiendas online; los sistemas de gestión y las
 * automatizaciones se ofrecen cuando la operación del cliente los necesita.
 *
 * Su fondo oscuro es intencional: dentro de una paleta monocromática, la
 * inversión de contraste es la forma de hacerla destacar sin introducir color,
 * que rompería el sistema. Va seguida de `WhyQuimora`, de superficie clara,
 * para separar visualmente el catálogo de servicios.
 */
export function SoftwareSolutions() {
  const t = COPY[useLocale()];
  return (
    <section id="soluciones" className="relative overflow-hidden bg-brand-dark">
      {/* Fondo: rejilla técnica difuminada hacia los bordes + halos radiales.
          La rejilla va en `style` porque combina imagen, tamaño y máscara: en
          utilidades sería una cadena arbitraria ilegible. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={GRID_STYLE} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(255,255,255,0.10),transparent_45%),radial-gradient(circle_at_88%_78%,rgba(255,255,255,0.07),transparent_45%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-32">
        {/* Encabezado: texto a la izquierda, ilustración de tienda a la derecha. */}
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-white/70">
              <Sparkles size={14} />
              {t.eyebrow}
            </span>
            <SplitMask
              text={t.title}
              className="mt-6 font-display text-3xl font-bold leading-[1.15] tracking-tight text-white md:text-display-lg"
            />
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-white/70 md:text-body">
              {t.intro}
            </p>
            <p className="mt-4 max-w-xl text-base leading-[1.7] text-white/70 md:text-body">
              {t.custom}
            </p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {t.capabilities.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-caption text-white/75"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <SolutionsVisual />
        </div>

        {/* Catálogo de soluciones */}
        <SolutionsCatalog />

        {/* Cierre + CTA */}
        <div className="mt-16 rounded-2xl border border-white/15 bg-white/[0.04] p-8 text-center md:p-12">
          <SplitMask
            as="h3"
            text={t.closingTitle}
            className="mx-auto max-w-2xl font-display text-2xl font-semibold leading-[1.25] text-white md:text-display-sm"
          />
          <p className="mx-auto mt-4 max-w-xl text-ui leading-[1.7] text-white/65 md:text-base">
            {t.closingBody}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappHref(t.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("contact", { method: "whatsapp", location: "soluciones" })}
              className={`inline-flex h-14 w-full items-center justify-center gap-2 rounded-md bg-white px-8 font-display text-ui font-semibold text-brand transition duration-200 hover:bg-white/90 sm:w-auto active:scale-[0.98] ${LIGHT_RING}`}
            >
              {t.whatsappCta}
              <ArrowRight size={18} />
              <NewTabHint />
            </a>
            <a
              href="#contacto"
              className={`inline-flex h-14 w-full items-center justify-center rounded-md border-2 border-white/40 bg-transparent px-8 font-display text-ui font-semibold text-white transition duration-200 hover:bg-white/10 sm:w-auto active:scale-[0.98] ${LIGHT_RING}`}
            >
              {t.quoteCta}
            </a>
          </div>
          <p className="mt-7 text-xs text-white/50">{t.footnote}</p>
        </div>
      </div>
    </section>
  );
}
