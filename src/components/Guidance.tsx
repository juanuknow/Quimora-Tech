import { SplitMask } from "./SplitMask";
import { ArrowUpRight } from "lucide-react";
import { requestDiagnosis } from "../lib/diagnosis";
import { FOCUS_RING, whatsappHref } from "../lib/site";
import { useLocale, type Localized } from "../lib/i18n";
import { NewTabHint } from "./NewTabHint";

const es = {
  eyebrow: "¿No sabes por dónde empezar?",
  title: "Te orientamos según tu situación",
  noSiteTitle: "Todavía no tengo web",
  noSiteLead: "Diagnóstico gratuito.",
  noSiteBody:
    "Responde unas preguntas y recibe una recomendación personalizada en menos de 2 minutos.",
  noSiteCta: "Comenzar diagnóstico",
  noScript: "El diagnóstico necesita JavaScript. Mientras tanto, cuéntanos tu caso:",
  noScriptMessage: "Hola, quiero hacer el Diagnóstico Digital Gratuito.",
  noScriptCta: "Escribir por WhatsApp",
  hasSiteTitle: "Ya tengo una web",
  hasSiteLead: "Revisión pagada de tu web.",
  hasSiteBody: "Te decimos qué mejorar primero en velocidad, SEO y conversión.",
  hasSiteCta: "Consultar disponibilidad",
  hasSiteNote:
    "Para sitios existentes. Confirmamos el alcance, el plazo y el precio antes de empezar.",
  detailsSummary: "Lo que recibes",
  detailsScope: "Un diagnóstico personalizado de un dominio y hasta tres páginas públicas.",
  videoTitle: "Video de 15 a 20 minutos",
  videoBody: "Te mostramos los hallazgos directamente sobre tu sitio.",
  pdfTitle: "PDF con acciones priorizadas",
  pdfBody: "Hasta cinco mejoras concretas, con evidencia y siguiente paso.",
  deliveryNote:
    "Entrega propuesta: cinco días hábiles desde el pago y la recepción de la información completa. No incluye implementación ni pruebas de seguridad.",
};
const COPY: Localized<typeof es> = {
  es,
  en: {
    eyebrow: "Not sure where to start?",
    title: "We'll guide you based on your situation",
    noSiteTitle: "I don't have a website yet",
    noSiteLead: "Free assessment.",
    noSiteBody: "Answer a few questions and get a personalized recommendation in under 2 minutes.",
    noSiteCta: "Start assessment",
    noScript: "The assessment needs JavaScript. In the meantime, tell us about your case:",
    noScriptMessage: "Hi, I'd like to take the Free Digital Assessment.",
    noScriptCta: "Message us on WhatsApp",
    hasSiteTitle: "I already have a website",
    hasSiteLead: "Paid review of your website.",
    hasSiteBody: "We tell you what to improve first in speed, SEO and conversion.",
    hasSiteCta: "Check availability",
    hasSiteNote: "For existing websites. We confirm the scope, timeline and price before we start.",
    detailsSummary: "What you get",
    detailsScope: "A personalized review of one domain and up to three public pages.",
    videoTitle: "15- to 20-minute video",
    videoBody: "We walk you through the findings directly on your site.",
    pdfTitle: "PDF with prioritized actions",
    pdfBody: "Up to five concrete improvements, with evidence and a next step.",
    deliveryNote:
      "Proposed delivery: five business days from payment and receipt of the complete information. Does not include implementation or security testing.",
  },
};

export function Guidance() {
  const t = COPY[useLocale()];
  return (
    <section aria-labelledby="guidance-title" className="border-t border-hairline bg-brand-soft">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-20">
        <p className="text-caption font-semibold text-muted-foreground">{t.eyebrow}</p>
        <SplitMask
          id="guidance-title"
          text={t.title}
          className="mt-4 font-display text-3xl font-semibold leading-[1.2] tracking-tight text-brand md:text-display"
        />
        <div className="mt-8 grid divide-y divide-hairline border-y border-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
          <article
            id="diagnostico"
            aria-labelledby="guidance-diagnosis-title"
            className="scroll-mt-28 py-7 md:pr-10"
          >
            <SplitMask
              as="h3"
              id="guidance-diagnosis-title"
              text={t.noSiteTitle}
              className="font-display text-subhead font-semibold text-brand"
            />
            <p className="mt-4 text-ui font-semibold text-brand">{t.noSiteLead}</p>
            <p className="mt-2 max-w-lg text-ui leading-relaxed text-foreground">{t.noSiteBody}</p>
            <button
              type="button"
              onClick={() => requestDiagnosis({ source: "seccion" })}
              className={`mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-cta px-6 text-ui font-semibold text-white transition-colors hover:bg-cta-hover ${FOCUS_RING}`}
            >
              {t.noSiteCta}
            </button>
            <noscript>
              <p className="mt-4 text-ui leading-relaxed text-foreground">
                {t.noScript}{" "}
                <a
                  href={whatsappHref(t.noScriptMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-semibold underline ${FOCUS_RING}`}
                >
                  {t.noScriptCta}
                  <NewTabHint />
                </a>
              </p>
            </noscript>
          </article>
          <article
            id="auditoria"
            aria-labelledby="guidance-audit-title"
            className="scroll-mt-28 py-7 md:pl-10"
          >
            <SplitMask
              as="h3"
              id="guidance-audit-title"
              text={t.hasSiteTitle}
              className="font-display text-subhead font-semibold text-brand"
            />
            <p className="mt-4 text-ui font-semibold text-brand">{t.hasSiteLead}</p>
            <p className="mt-2 max-w-lg text-ui leading-relaxed text-foreground">{t.hasSiteBody}</p>
            <a
              href="#contacto"
              className={`mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-cta px-6 text-ui font-semibold text-white transition-colors hover:bg-cta-hover ${FOCUS_RING}`}
            >
              {t.hasSiteCta}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <p className="mt-3 text-caption leading-relaxed text-muted-foreground">
              {t.hasSiteNote}
            </p>
            <details className="mt-5 border-t border-hairline">
              <summary
                className={`min-h-11 cursor-pointer py-3 font-display text-ui font-semibold text-brand underline underline-offset-4 ${FOCUS_RING}`}
              >
                {t.detailsSummary}
              </summary>
              <div className="pb-3 text-ui leading-relaxed text-foreground">
                <p>{t.detailsScope}</p>
                <ul className="mt-4 space-y-4">
                  <li>
                    <p className="font-semibold text-brand">{t.videoTitle}</p>
                    <p>{t.videoBody}</p>
                  </li>
                  <li>
                    <p className="font-semibold text-brand">{t.pdfTitle}</p>
                    <p>{t.pdfBody}</p>
                  </li>
                </ul>
                <p className="mt-4 text-caption leading-relaxed text-muted-foreground">
                  {t.deliveryNote}
                </p>
              </div>
            </details>
          </article>
        </div>
      </div>
    </section>
  );
}
