import { SplitMask } from "./SplitMask";
import { useLocale, type Localized } from "../lib/i18n";

type Reason = {
  title: string;
  problem: string;
  solution: string;
  standards: readonly string[];
};

const es = {
  eyebrow: "Por qué Quimora Tech",
  title: "Lo que tu web debe lograr, y cómo lo conseguimos",
  intro:
    "Cuatro problemas que vemos en casi todos los negocios y lo que hacemos en cada proyecto para resolverlos.",
  problemHeader: "El problema",
  solutionHeader: "Cómo lo resolvemos",
  standardHeader: "Estándar",
  responseTime: "Respondemos tus mensajes en menos de 24 horas.",
  reasons: [
    {
      title: "Que te encuentren",
      problem: "Sin información clara en buscadores, es más difícil descubrir tu negocio.",
      solution:
        "SEO desde el primer día: estructura, velocidad y contenido pensados para búsquedas locales.",
      standards: ["Buenas prácticas de SEO técnico"],
    },
    {
      title: "Que no se vayan",
      problem: "Una web lenta pierde visitas antes de mostrarse.",
      solution: "Sitios ligeros y diseñados primero para el celular.",
      standards: ["Optimización de carga", "Diseño responsive"],
    },
    {
      title: "Que te escriban",
      problem: "Recibir visitas no sirve si nadie contacta ni compra.",
      solution: "Cada página lleva a una acción clara: WhatsApp, cotización o compra.",
      standards: ["Una acción principal por página"],
    },
    {
      title: "Que sepas qué funciona",
      problem: "Sin datos, no sabes qué mejorar.",
      solution: "Presencia incluye Google Analytics; Crecimiento suma Google Search Console.",
      standards: ["Medición según el plan"],
    },
  ] as readonly Reason[],
};

const COPY: Localized<typeof es> = {
  es,
  en: {
    eyebrow: "Why Quimora Tech",
    title: "What your website must achieve, and how we make it happen",
    intro:
      "Four problems we see in almost every business and what we do in every project to solve them.",
    problemHeader: "The problem",
    solutionHeader: "How we solve it",
    standardHeader: "Standard",
    responseTime: "We reply to your messages in under 24 hours.",
    reasons: [
      {
        title: "Get found",
        problem:
          "Without clear information on search engines, your business is harder to discover.",
        solution: "SEO from day one: structure, speed and content designed for local searches.",
        standards: ["Technical SEO best practices"],
      },
      {
        title: "Keep them from leaving",
        problem: "A slow website loses visitors before it even loads.",
        solution: "Lightweight sites designed for mobile first.",
        standards: ["Load optimization", "Responsive design"],
      },
      {
        title: "Get them to reach out",
        problem: "Getting visits is useless if nobody contacts you or buys.",
        solution: "Every page leads to a clear action: WhatsApp, a quote or a purchase.",
        standards: ["One main action per page"],
      },
      {
        title: "Know what works",
        problem: "Without data, you don't know what to improve.",
        solution: "Presence includes Google Analytics; Growth adds Google Search Console.",
        standards: ["Measurement based on the plan"],
      },
    ],
  },
};

export function WhyQuimora() {
  const t = COPY[useLocale()];
  return (
    <section
      id="servicios"
      aria-labelledby="why-quimora-title"
      className="scroll-mt-28 border-t border-hairline bg-background"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-20">
        <p className="text-caption font-semibold text-muted-foreground">{t.eyebrow}</p>
        <SplitMask
          id="why-quimora-title"
          text={t.title}
          className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.2] tracking-tight text-brand md:text-display"
        />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground md:text-body">
          {t.intro}
        </p>
        <div
          aria-hidden="true"
          className="mt-10 hidden gap-8 border-b border-hairline pb-3 text-caption font-semibold text-muted-foreground md:grid md:grid-cols-[1fr_1.4fr_0.85fr]"
        >
          <span>{t.problemHeader}</span>
          <span>{t.solutionHeader}</span>
          <span>{t.standardHeader}</span>
        </div>
        <ul className="mt-8 divide-y divide-hairline border-y border-hairline md:mt-0 md:border-t-0">
          {t.reasons.map((reason) => (
            <li
              key={reason.title}
              className="grid gap-4 py-6 md:grid-cols-[1fr_1.4fr_0.85fr] md:gap-8 md:py-7"
            >
              <div>
                <SplitMask
                  as="h3"
                  text={reason.title}
                  className="font-display text-lg font-semibold text-brand"
                />
                <p className="mt-2 text-ui leading-relaxed text-muted-foreground">
                  {reason.problem}
                </p>
              </div>
              <div>
                <p className="mb-1 text-caption font-semibold text-muted-foreground md:sr-only">
                  {t.solutionHeader}
                </p>
                <p className="text-ui leading-relaxed text-foreground">{reason.solution}</p>
              </div>
              <div>
                <p className="mb-2 text-caption font-semibold text-muted-foreground md:sr-only">
                  {t.standardHeader}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {reason.standards.map((standard) => (
                    <li
                      key={standard}
                      className="rounded-md bg-brand-soft px-3 py-2 text-caption font-medium text-brand"
                    >
                      {standard}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-caption text-muted-foreground">{t.responseTime}</p>
      </div>
    </section>
  );
}
