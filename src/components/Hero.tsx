import { HeroDemo } from "./hero-demo/HeroDemo";
import { SplitMask } from "./SplitMask";
import { FOCUS_RING } from "../lib/site";
import { useLocale, type Localized } from "../lib/i18n";

const es = {
  titleStart: "Tu web actual no te trae clientes.",
  titleEnd: "La reconstruimos para que sí.",
  subtitle:
    "Diseñamos y desarrollamos páginas web en Cali, rápidas y optimizadas para celulares, para hacer crecer tu negocio en internet sin dolores de cabeza técnicos.",
  primaryCta: "Solicitar mi cotización gratis",
  secondaryCta: "Ver Proyectos",
};
const COPY: Localized<typeof es> = {
  es,
  en: {
    titleStart: "Your current website isn't bringing you customers.",
    titleEnd: "We rebuild it so it does.",
    subtitle:
      "We design and build fast, mobile-optimized websites from Cali, Colombia, to grow your business online without the technical headaches.",
    primaryCta: "Request my free quote",
    secondaryCta: "View Projects",
  },
};

/* -------------------- Hero -------------------- */
export function Hero() {
  const t = COPY[useLocale()];
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-20 lg:grid-cols-[1.15fr_1fr] md:px-10 md:py-28">
        <div className="relative z-10 min-w-0">
          <span aria-hidden="true" className="mb-6 block h-1 w-16 rounded-full bg-accent-teal" />
          <SplitMask
            as="h1"
            immediate
            text={`${t.titleStart}\n${t.titleEnd}`}
            className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-brand sm:text-5xl md:text-display-xl"
          />
          <p className="animate-rise-in mt-6 max-w-xl text-base leading-[1.6] text-foreground [--delay:120ms] md:text-body">
            {t.subtitle}
          </p>
          <div className="animate-rise-in mt-10 flex flex-col gap-3 [--delay:240ms] sm:flex-row">
            <a
              href="#contacto"
              className={`inline-flex h-14 items-center justify-center rounded-md bg-cta px-8 font-display text-ui font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all duration-200 hover:scale-[1.03] hover:bg-cta-hover hover:shadow-[0_10px_28px_rgba(0,0,0,0.28)] active:scale-100 ${FOCUS_RING}`}
            >
              {t.primaryCta}
            </a>
            <a
              href="#showcase"
              className={`inline-flex h-14 items-center justify-center rounded-md border-2 border-brand bg-transparent px-8 font-display text-ui font-semibold text-brand transition-all duration-200 hover:scale-[1.03] hover:bg-brand-soft hover:shadow-[0_8px_22px_rgba(0,0,0,0.12)] active:scale-100 ${FOCUS_RING}`}
            >
              {t.secondaryCta}
            </a>
          </div>
        </div>
        <HeroDemo />
      </div>
    </section>
  );
}
