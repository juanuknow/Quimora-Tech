import { SplitMask } from "./SplitMask";
import { useEffect, useRef, useState } from "react";
import { FOCUS_RING } from "../lib/site";
import { useLocale, type Localized } from "../lib/i18n";

/** Duración del cierre del panel; coincide con `duration-300` de su transición. */
const COLLAPSE_MS = 300;

/* -------------------- FAQ -------------------- */
type Faq = { q: string; a: string };

const TITLE: Localized<string> = { es: "Preguntas Frecuentes", en: "Frequently Asked Questions" };

const FAQS_ES: readonly Faq[] = [
  {
    q: "¿Cuánto tiempo tarda en estar lista mi web?",
    a: "Emprendedor y Presencia tienen un plazo orientativo de 2 a 3 semanas; Crecimiento, de 2 a 4. En A Medida depende del alcance. Confirmamos el calendario en la cotización y el plazo empieza cuando recibimos el contenido y la información acordados para iniciar.",
  },
  {
    q: "¿Puedo editar la web después?",
    a: "Crecimiento incluye un panel para editar textos e imágenes. En A Medida definimos las funciones de administración en la propuesta. Emprendedor y Presencia no incluyen ese panel; puedes consultarnos por cambios o mantenimiento.",
  },
  {
    q: "¿Incluye posicionamiento en Google (SEO)?",
    a: "Todos los planes incluyen buenas prácticas de SEO técnico; no garantizan una posición en Google. Presencia incluye Google Analytics, y Crecimiento suma Google Search Console. En A Medida confirmamos las herramientas en la propuesta.",
  },
  {
    q: "¿Qué pasa si necesito cambios después?",
    a: "El soporte de lanzamiento depende del plan; Crecimiento incluye un mes después del lanzamiento. Los cambios adicionales y el mantenimiento se acuerdan por separado. En A Medida la propuesta define el alcance y la duración del mantenimiento incluido.",
  },
  {
    q: "¿De quién es la web cuando terminamos?",
    a: "Te entregamos los accesos y archivos del proyecto. La titularidad de los entregables y las condiciones de entrega quedan por escrito en la propuesta o el contrato.",
  },
  {
    q: "¿Cómo se define el precio de mi web?",
    a: "Los precios publicados son referencias de partida. Confirmamos por escrito las páginas, funciones, contenido, revisiones, soporte y costos de terceros antes de empezar. El precio final depende de ese alcance.",
  },
  {
    q: "¿Trabajan con negocios fuera de Cali?",
    a: "Sí. Trabajamos con toda Colombia de forma remota: reuniones por videollamada y coordinación por WhatsApp. La distancia no es problema.",
  },
];

const FAQS: Localized<readonly Faq[]> = {
  es: FAQS_ES,
  en: [
    {
      q: "How long does it take for my website to be ready?",
      a: "Starter and Presence have an estimated timeline of 2 to 3 weeks; Growth, 2 to 4. For Custom it depends on the scope. We confirm the schedule in the quote, and the timeline starts once we receive the content and information agreed on to begin.",
    },
    {
      q: "Can I edit the website afterwards?",
      a: "Growth includes a dashboard to edit text and images. For Custom, we define the admin features in the proposal. Starter and Presence don't include that dashboard; you can ask us about changes or maintenance.",
    },
    {
      q: "Does it include Google ranking (SEO)?",
      a: "Every plan includes technical SEO best practices; they don't guarantee a position on Google. Presence includes Google Analytics, and Growth adds Google Search Console. For Custom, we confirm the tools in the proposal.",
    },
    {
      q: "What if I need changes later?",
      a: "Launch support depends on the plan; Growth includes one month after launch. Additional changes and maintenance are agreed separately. For Custom, the proposal defines the scope and duration of the included maintenance.",
    },
    {
      q: "Who owns the website when we're done?",
      a: "We hand over the project's access and files. Ownership of the deliverables and the delivery terms are set out in writing in the proposal or contract.",
    },
    {
      q: "How is the price of my website set?",
      a: "Published prices are starting references. Before we start, we confirm in writing the pages, features, content, revisions, support and third-party costs. The final price depends on that scope.",
    },
    {
      q: "Do you work with businesses outside Cali?",
      a: "Yes. We work remotely with clients across Colombia: video-call meetings and coordination over WhatsApp. Distance is not a problem.",
    },
  ],
};

/**
 * "+" que se vuelve "−" girando su barra vertical 90°.
 *
 * Sustituye al intercambio de los íconos Plus y Minus de lucide: cambiar un
 * nodo por otro no admite transición, así que el indicador saltaba de golpe
 * mientras el panel se abría con calma.
 */
function PlusMinusIcon({ open }: { open: boolean }) {
  const bar =
    "absolute left-1/2 top-1/2 h-[1.5px] w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current";

  return (
    <span aria-hidden="true" className="relative block h-4 w-4">
      <span className={bar} />
      <span
        className={`${bar} transition-[rotate] duration-300 ease-out ${
          open ? "rotate-0" : "rotate-90"
        }`}
      />
    </span>
  );
}

/** Mismo texto que se ve en pantalla — el JSON-LD nunca puede decir algo distinto del acordeón. */
function faqJsonLd(faqs: readonly Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/**
 * Acordeón de preguntas frecuentes.
 *
 * - Cada pregunta es un encabezado (`h3`) con el botón dentro: con lector de
 *   pantalla se salta de pregunta en pregunta por encabezados.
 * - Se pueden abrir varias a la vez, para comparar respuestas sin que el
 *   contenido se desplace al cerrar otra.
 * - Las respuestas cerradas llevan `hidden="until-found"`: la búsqueda del
 *   navegador (Ctrl+F) las encuentra y, al hacerlo, `beforematch` las abre.
 *   Se aplica al terminar el cierre para no cortar la animación. Donde no hay
 *   soporte (Safari) se comporta como `hidden` normal.
 */
export function FAQ() {
  const locale = useLocale();
  const faqs = FAQS[locale];
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0]));
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const openRef = useRef(open);
  openRef.current = open;

  const setItem = (i: number, isOpen: boolean) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (isOpen) next.add(i);
      else next.delete(i);
      return next;
    });

  const toggle = (i: number) => {
    const opening = !open.has(i);
    // Se retira antes de abrir para que la transición de altura vea el contenido.
    if (opening) panelRefs.current[i]?.removeAttribute("hidden");
    setItem(i, opening);
  };

  // Ctrl+F revela el panel por su cuenta: se refleja en el estado (aria-expanded).
  useEffect(() => {
    const cleanups = panelRefs.current.map((panel, i) => {
      if (!panel) return () => {};
      const onMatch = () => setItem(i, true);
      panel.addEventListener("beforematch", onMatch);
      return () => panel.removeEventListener("beforematch", onMatch);
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  // React 19 serializa `hidden` como booleano y descarta "until-found", así que
  // se aplica en el DOM. Con movimiento reducido no hay transición que esperar.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = panelRefs.current.map((panel, i) => {
      if (!panel || open.has(i) || panel.hasAttribute("hidden")) return undefined;
      return window.setTimeout(
        () => {
          if (!openRef.current.has(i)) panel.setAttribute("hidden", "until-found");
        },
        reduce ? 0 : COLLAPSE_MS,
      );
    });
    return () => timers.forEach((t) => t !== undefined && window.clearTimeout(t));
  }, [open]);

  return (
    <section id="faq" className="border-t border-hairline bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <div className="mx-auto max-w-[820px] px-6 py-24 md:py-28">
        <SplitMask
          text={TITLE[locale]}
          className="text-center font-display text-3xl font-semibold leading-[1.2] tracking-tight text-brand md:text-display"
        />
        <div className="mt-12 divide-y divide-hairline border-y border-hairline">
          {faqs.map((f, i) => {
            const isOpen = open.has(i);
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-brand ${FOCUS_RING}`}
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base font-semibold text-foreground md:text-body">
                      {f.q}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                        isOpen ? "border-brand bg-brand text-white" : "border-hairline text-brand"
                      }`}
                    >
                      <PlusMinusIcon open={isOpen} />
                    </span>
                  </button>
                </h3>
                {/* Sin `inert`: excluiría la respuesta de la búsqueda del navegador.
                    Cerrada no se ve (fila de 0 px) ni tiene nada enfocable. */}
                <div
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div
                    className={`min-h-0 transition-opacity duration-300 ease-out ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <p className="pb-6 pr-12 text-ui leading-[1.6] text-foreground/75">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
