import { SplitMask } from "./SplitMask";
import type { CSSProperties } from "react";
import { MessageCircle, Code2, Rocket, TrendingUp, type LucideIcon } from "lucide-react";
import { useInView } from "../lib/hooks";
import { useLocale, type Localized } from "../lib/i18n";

/* -------------------- Timeline (signature) -------------------- */
type StepId = "diagnostico" | "desarrollo" | "lanzamiento" | "soporte";

/** Datos de cada etapa que no dependen del idioma. */
const STEP_BASE: readonly { id: StepId; icon: LucideIcon; accent: boolean }[] = [
  { id: "diagnostico", icon: MessageCircle, accent: false },
  { id: "desarrollo", icon: Code2, accent: false },
  { id: "lanzamiento", icon: Rocket, accent: true },
  { id: "soporte", icon: TrendingUp, accent: false },
];

type StepCopy = { week: string; title: string; body: string };

const es = {
  eyebrow: "Alcance y plazo acordados antes de empezar",
  title: "Crecer es Simple",
  intro:
    "Plazos orientativos de 2 a 4 semanas según el plan; los proyectos a medida tienen su propio calendario. Empezamos cuando recibimos el contenido y la información acordados.",
  steps: {
    diagnostico: {
      week: "ETAPA 1",
      title: "Diagnóstico",
      body: "Escuchamos tus metas, analizamos tu competencia y definimos la estrategia.",
    },
    desarrollo: {
      week: "ETAPA 2",
      title: "Desarrollo",
      body: "Diseñamos y desarrollamos tu web con las últimas tecnologías, optimizada desde el inicio.",
    },
    lanzamiento: {
      week: "ETAPA 3",
      title: "Lanzamiento",
      body: "Revisamos contigo la web y la publicamos conforme al alcance acordado.",
    },
    soporte: {
      week: "DESPUÉS",
      title: "Soporte y mantenimiento",
      body: "El soporte de lanzamiento depende del plan. El mantenimiento y las mejoras se acuerdan en la propuesta.",
    },
  } as Record<StepId, StepCopy>,
};
const COPY: Localized<typeof es> = {
  es,
  en: {
    eyebrow: "Scope and timeline agreed before we start",
    title: "Growing Is Simple",
    intro:
      "Estimated timelines of 2 to 4 weeks depending on the plan; custom projects have their own schedule. We start once we receive the agreed content and information.",
    steps: {
      diagnostico: {
        week: "STAGE 1",
        title: "Discovery",
        body: "We listen to your goals, analyze your competition and define the strategy.",
      },
      desarrollo: {
        week: "STAGE 2",
        title: "Development",
        body: "We design and build your website with modern technology, optimized from the start.",
      },
      lanzamiento: {
        week: "STAGE 3",
        title: "Launch",
        body: "We review the website with you and publish it according to the agreed scope.",
      },
      soporte: {
        week: "AFTER",
        title: "Support and maintenance",
        body: "Launch support depends on the plan. Maintenance and improvements are agreed in the proposal.",
      },
    },
  },
};

type Step = (typeof STEP_BASE)[number] & StepCopy;

function useSteps(): readonly Step[] {
  const { steps } = COPY[useLocale()];
  return STEP_BASE.map((base) => ({ ...base, ...steps[base.id] }));
}

export function Timeline() {
  const t = COPY[useLocale()];
  return (
    <section id="nosotros" className="border-t border-hairline bg-hairline/60">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-28">
        <div className="text-center">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-accent-strong">
            {t.eyebrow}
          </p>
          <SplitMask
            text={t.title}
            className="mt-4 font-display text-3xl font-semibold leading-[1.2] tracking-tight text-brand md:text-display"
          />
          <p className="mx-auto mt-4 max-w-2xl text-ui leading-relaxed text-foreground/75">
            {t.intro}
          </p>
        </div>

        <TimelineDesktop />
        <TimelineMobile />
      </div>
    </section>
  );
}

/** Duración del trazado de la línea de conexión. */
const LINE_DRAW_MS = 1000;

/**
 * Momento en que la línea alcanza el ícono `i`, en ms desde que arranca.
 *
 * Con 4 columnas, los íconos quedan centrados en el 12,5 / 37,5 / 62,5 / 87,5 %
 * del ancho, y la línea recorre del 8 % al 92 % (84 % de ancho útil). La
 * fracción recorrida hasta cada ícono —(centro − 8) / 84— cae en 5,4 / 35,1 /
 * 64,9 / 94,6 %, que sobre 1000 ms es prácticamente 50 + i·300.
 *
 * De ahí que la línea use `ease-linear`: con una curva de salida el trazo
 * adelantaría al tiempo y los íconos aparecerían después de que la línea ya
 * pasó por ellos.
 */
const stepPopDelay = (i: number) => 50 + i * 300;

function TimelineDesktop() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35);
  const steps = useSteps();

  return (
    <div ref={ref} className="relative mt-20 hidden md:block">
      {/* Riel base, siempre completo; la línea de marca se dibuja encima. */}
      <div className="absolute left-[8%] right-[8%] top-8 h-[2px] bg-white" />
      <div
        style={{ transitionDuration: `${LINE_DRAW_MS}ms` }}
        className={`absolute left-[8%] right-[8%] top-8 h-[2px] origin-left bg-brand transition-[scale] ease-linear ${
          inView ? "scale-x-100" : "scale-x-0"
        }`}
      />
      <div className="relative grid grid-cols-4 gap-6">
        {steps.map(({ id, week, icon: Icon, accent, title, body }, i) => (
          <div key={id} className="flex flex-col items-center text-center">
            <div
              style={{ "--delay": `${stepPopDelay(i)}ms` } as CSSProperties}
              className={`relative z-10 grid h-16 w-16 place-items-center rounded-full border-2 ${
                accent
                  ? "border-accent-strong bg-white text-accent-strong"
                  : "border-brand bg-white text-brand"
              } ${inView ? "animate-icon-pop" : "scale-0 opacity-0"}`}
            >
              <Icon size={26} strokeWidth={1.9} />
            </div>
            <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              {week}
            </p>
            <SplitMask
              as="h3"
              text={title}
              className="mt-2 font-display text-xl font-semibold text-foreground"
            />
            <p className="mt-2 max-w-[240px] text-sm leading-[1.6] text-foreground/75">{body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineMobile() {
  const { ref, inView } = useInView<HTMLDivElement>(0.05);
  const steps = useSteps();

  // La línea decorativa vive FUERA del <ol>: un <ol> solo admite <li> como hijos
  // directos (regla `list` de axe/Lighthouse). El wrapper es el que se observa y
  // el que ancla la posición absoluta de la línea. `bottom-10` (= el `bottom-2` de
  // antes + los 2 rem del `space-y-8` que recibía como hijo del <ol>) mantiene su
  // longitud exacta: sin esa compensación la línea quedaría 32 px más larga.
  return (
    <div ref={ref} className="relative mt-14 md:hidden">
      {/* En vertical la línea se dibuja de arriba abajo. */}
      <div
        aria-hidden="true"
        style={{ transitionDuration: `${LINE_DRAW_MS}ms` }}
        className={`absolute bottom-10 left-[27px] top-2 w-[2px] origin-top bg-brand/30 transition-[scale] ease-linear ${
          inView ? "scale-y-100" : "scale-y-0"
        }`}
      />
      <ol className="relative space-y-8">
        {steps.map((step) => (
          <TimelineMobileStep key={step.id} step={step} />
        ))}
      </ol>
    </div>
  );
}

/**
 * Apilados en vertical, los pasos rara vez caben juntos en pantalla: cada uno
 * observa su propio elemento para que el ícono aparezca al llegar a él, en vez
 * de haberse animado ya fuera de vista.
 */
function TimelineMobileStep({ step }: { step: Step }) {
  const { week, icon: Icon, accent, title, body } = step;
  const { ref, inView } = useInView<HTMLLIElement>(0.5);

  return (
    <li ref={ref} className="relative flex gap-5">
      <div
        className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 bg-white ${
          accent ? "border-accent-strong text-accent-strong" : "border-brand text-brand"
        } ${inView ? "animate-icon-pop" : "scale-0 opacity-0"}`}
      >
        <Icon size={22} strokeWidth={1.9} />
      </div>
      <div className="min-w-0 pt-1">
        <p className="font-display text-note font-semibold uppercase tracking-[0.14em] text-brand">
          {week}
        </p>
        <SplitMask
          as="h3"
          text={title}
          className="mt-1 font-display text-lg font-semibold text-foreground"
        />
        <p className="mt-1 text-ui leading-[1.6] text-foreground/75">{body}</p>
      </div>
    </li>
  );
}
