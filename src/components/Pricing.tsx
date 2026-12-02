import { SplitMask } from "./SplitMask";
import { useState, type KeyboardEvent } from "react";
import { Check, ChevronLeft, ChevronRight, Gift, X } from "lucide-react";
import { FOCUS_RING, trackEvent, whatsappHref } from "../lib/site";
import {
  getPlanName,
  getPlans,
  PLAN_EXCLUDES,
  PLAN_INCLUDES,
  type Plan,
} from "../lib/pricing-data";
import { useLocale, type Localized } from "../lib/i18n";

const es = {
  title: "Elige el alcance que necesita tu negocio",
  subtitle:
    "Precios claros desde el inicio. Elige un plan para ver su precio y todo lo que incluye.",
  previousPlan: (name: string) => `Plan anterior: ${name}`,
  nextPlan: (name: string) => `Plan siguiente: ${name}`,
  plansLabel: "Planes",
  quotedTab: "A cotizar",
  position: (current: number, total: number) => `Plan ${current} de ${total}`,
  customMessage: "Hola, quiero cotizar un proyecto a medida",
  planMessage: (name: string) => `Hola, me interesa el plan ${name}`,
  delivery: "Entrega",
  support: "Soporte",
  customCta: "Cotizar por WhatsApp",
  planCta: (name: string) => `Quiero el plan ${name} →`,
  confirmNote: "Confirmamos alcance y precio final antes de empezar.",
  whatYouGet: "Lo que obtienes",
  includesAll: (what: string) => `＋ Todo lo incluido en ${what}`,
  allPlans: "En todos los planes",
  maintenanceTitle: "¿Ya tienes tu web funcionando?",
  maintenanceBody:
    "Cotizamos el mantenimiento mensual según las tareas que necesites, como actualizaciones, respaldos o cambios de contenido.",
  maintenanceCta: "Cotizar mantenimiento",
  notIncluded: "No incluido en ningún plan",
};
const COPY: Localized<typeof es> = {
  es,
  en: {
    title: "Choose the scope your business needs",
    subtitle:
      "Clear pricing from the start. Pick a plan to see its price and everything it includes.",
    previousPlan: (name) => `Previous plan: ${name}`,
    nextPlan: (name) => `Next plan: ${name}`,
    plansLabel: "Plans",
    quotedTab: "Quoted",
    position: (current, total) => `Plan ${current} of ${total}`,
    customMessage: "Hi, I'd like a quote for a custom project",
    planMessage: (name) => `Hi, I'm interested in the ${name} plan`,
    delivery: "Delivery",
    support: "Support",
    customCta: "Get a quote on WhatsApp",
    planCta: (name) => `I want the ${name} plan →`,
    confirmNote: "We confirm the scope and final price before we start.",
    whatYouGet: "What you get",
    includesAll: (what) => `＋ Everything in ${what}`,
    allPlans: "In every plan",
    maintenanceTitle: "Already have a website up and running?",
    maintenanceBody:
      "We quote monthly maintenance based on the tasks you need, such as updates, backups or content changes.",
    maintenanceCta: "Get a maintenance quote",
    notIncluded: "Not included in any plan",
  },
};

export function Pricing() {
  const locale = useLocale();
  const t = COPY[locale];
  const plans = getPlans(locale);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      plans.findIndex((plan) => plan.defaultSelected),
    ),
  );
  const previousIndex = (activeIndex - 1 + plans.length) % plans.length;
  const nextIndex = (activeIndex + 1) % plans.length;

  /** Lo que incluye un plan: el nombre del plan base en este idioma, o la nota libre. */
  const includesLabel = (plan: Plan) =>
    plan.includesPlan ? getPlanName(plan.includesPlan, locale) : plan.includesNote;

  function selectPlan(index: number, focus = false) {
    if (index !== activeIndex) {
      setActiveIndex(index);
      // `id` estable (nombre en español): el evento no cambia con el idioma.
      trackEvent("pricing_plan_select", { plan: plans[index].id });
    }
    if (focus) {
      const tab = document.getElementById(`pricing-tab-${index}`);
      tab?.focus();
      tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const index = Number(event.currentTarget.dataset.index);
    let destination: number | undefined;
    if (event.key === "ArrowRight") destination = (index + 1) % plans.length;
    if (event.key === "ArrowLeft") destination = (index - 1 + plans.length) % plans.length;
    if (event.key === "Home") destination = 0;
    if (event.key === "End") destination = plans.length - 1;
    if (destination !== undefined) {
      event.preventDefault();
      selectPlan(destination, true);
    }
  }

  function movePlan(index: number) {
    selectPlan(index);
  }

  return (
    <section id="precios" className="border-t border-hairline bg-background">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <SplitMask
            text={t.title}
            className="font-display text-3xl font-semibold leading-[1.2] tracking-tight text-brand md:text-display"
          />
          <p className="mx-auto mt-4 max-w-xl text-base text-foreground/80 md:text-body">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 flex items-center gap-3 md:mt-14">
          <button
            type="button"
            onClick={() => movePlan(previousIndex)}
            aria-label={t.previousPlan(plans[previousIndex].name)}
            className={`hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-hairline bg-background text-brand transition-colors hover:bg-brand-soft md:grid ${FOCUS_RING}`}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <div
            role="tablist"
            aria-label={t.plansLabel}
            className="flex min-w-0 flex-1 snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth px-1 py-2 md:grid md:grid-cols-4 md:overflow-visible"
          >
            {plans.map((item, index) => (
              <button
                key={item.id}
                id={`pricing-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls={`pricing-panel-${index}`}
                tabIndex={activeIndex === index ? 0 : -1}
                data-index={index}
                onClick={() => selectPlan(index)}
                onKeyDown={onTabKeyDown}
                className={`min-h-16 min-w-[44%] snap-start rounded-xl border px-4 py-3 text-left transition-colors motion-reduce:transition-none md:min-w-0 ${FOCUS_RING} ${
                  activeIndex === index
                    ? "border-brand bg-brand text-white"
                    : "border-hairline bg-background text-brand hover:bg-brand-soft"
                }`}
              >
                <span className="block font-display text-sm font-semibold">{item.name}</span>
                <span
                  className={`mt-0.5 block text-xs ${
                    activeIndex === index ? "text-white/80" : "text-muted-foreground"
                  }`}
                >
                  {item.quoted ? t.quotedTab : item.price}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => movePlan(nextIndex)}
            aria-label={t.nextPlan(plans[nextIndex].name)}
            className={`hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-hairline bg-background text-brand transition-colors hover:bg-brand-soft md:grid ${FOCUS_RING}`}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <p
          className="mt-2 text-center text-sm text-muted-foreground"
          aria-live="polite"
          aria-atomic="true"
        >
          {t.position(activeIndex + 1, plans.length)}
        </p>

        <div
          id="pricing-panels"
          className="mt-5 grid overflow-hidden rounded-2xl border border-hairline bg-background"
        >
          {plans.map((panelPlan, index) => {
            const isActive = activeIndex === index;
            const message = panelPlan.quoted ? t.customMessage : t.planMessage(panelPlan.name);
            const includes = includesLabel(panelPlan);

            return (
              <div
                key={panelPlan.id}
                id={`pricing-panel-${index}`}
                role="tabpanel"
                aria-labelledby={`pricing-tab-${index}`}
                aria-hidden={!isActive}
                inert={!isActive}
                className={`[grid-area:1/1] grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${isActive ? "visible" : "invisible"}`}
              >
                <div className="flex flex-col bg-brand-soft p-6 sm:p-8 md:p-10">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-foreground/70">
                    {panelPlan.audience}
                  </p>
                  <SplitMask
                    key={panelPlan.name}
                    as="h3"
                    text={panelPlan.name}
                    className="mt-2 font-display text-2xl font-bold tracking-tight text-brand"
                  />
                  <p className="mt-5 font-display text-3xl font-bold leading-tight text-brand md:text-4xl">
                    {panelPlan.price}
                    <span className="mt-1 block font-sans text-sm font-normal text-foreground/70">
                      {panelPlan.period}
                    </span>
                  </p>
                  {panelPlan.promo && (
                    <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-background px-3 py-2 font-display text-xs font-semibold text-brand">
                      <Gift size={14} aria-hidden="true" />
                      {panelPlan.promo}
                    </span>
                  )}
                  <p className="mt-5 text-ui leading-[1.6] text-foreground/80">
                    {panelPlan.description}
                  </p>
                  <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-hairline pt-4 text-sm text-foreground/80">
                    <div>
                      <dt>{t.delivery}</dt>
                      <dd className="font-semibold text-brand">{panelPlan.delivery}</dd>
                    </div>
                    <div>
                      <dt>{t.support}</dt>
                      <dd className="font-semibold text-brand">{panelPlan.support}</dd>
                    </div>
                  </dl>
                  <div className="mt-auto pt-8">
                    <a
                      href={whatsappHref(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("pricing_plan_cta", { plan: panelPlan.id })}
                      className={`inline-flex min-h-12 w-full items-center justify-center rounded-md bg-cta px-5 py-3 text-center font-display text-sm font-semibold text-white transition-colors hover:bg-cta-hover active:scale-[0.98] ${FOCUS_RING}`}
                    >
                      {panelPlan.quoted ? t.customCta : t.planCta(panelPlan.name)}
                    </a>
                    <p className="mt-2 text-center text-xs text-foreground/70">{t.confirmNote}</p>
                  </div>
                </div>

                <div className="flex flex-col p-6 sm:p-8 md:p-10">
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {t.whatYouGet}
                  </h4>
                  {includes && (
                    <p className="mt-4 inline-flex items-center rounded-lg border border-dashed border-hairline bg-brand-soft px-3 py-2 text-sm font-semibold text-brand">
                      {t.includesAll(includes)}
                    </p>
                  )}
                  {/* Cuatro filas reparten la lista más larga en dos columnas; las listas cortas comienzan arriba sin dejar un hueco al final. */}
                  <ul className="mt-5 grid flex-1 content-between gap-x-6 gap-y-4 sm:grid-cols-1 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-4">
                    {panelPlan.adds.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-[1.45] text-foreground/85"
                      >
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                          <Check size={12} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => movePlan(previousIndex)}
            aria-label={t.previousPlan(plans[previousIndex].name)}
            className={`grid h-11 w-11 place-items-center rounded-full border border-hairline bg-background text-brand transition-colors hover:bg-brand-soft ${FOCUS_RING}`}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <span className="text-xs text-muted-foreground" aria-hidden="true">
            {activeIndex + 1} / {plans.length}
          </span>
          <button
            type="button"
            onClick={() => movePlan(nextIndex)}
            aria-label={t.nextPlan(plans[nextIndex].name)}
            className={`grid h-11 w-11 place-items-center rounded-full border border-hairline bg-background text-brand transition-colors hover:bg-brand-soft ${FOCUS_RING}`}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-hairline pt-6 text-sm text-foreground/80">
          <strong className="font-display font-semibold text-brand">{t.allPlans}</strong>
          {PLAN_INCLUDES[locale].map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <Check size={15} aria-hidden="true" className="shrink-0 text-brand" />
              {item}
            </span>
          ))}
        </div>

        <ul
          className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
          aria-label={t.notIncluded}
        >
          <li className="font-display font-semibold text-brand">{t.notIncluded}</li>
          {PLAN_EXCLUDES[locale].map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <X size={15} aria-hidden="true" className="shrink-0 text-muted-foreground" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-5 rounded-2xl border border-hairline bg-brand-soft/40 p-6 text-center sm:flex-row sm:text-left md:p-8">
          <div>
            <SplitMask
              as="h3"
              text={t.maintenanceTitle}
              className="font-display text-lg font-semibold text-brand"
            />
            <p className="mt-1.5 text-sm leading-[1.6] text-foreground/75">{t.maintenanceBody}</p>
          </div>
          <a
            href="#contacto"
            className={`inline-flex h-12 shrink-0 items-center justify-center rounded-md border-2 border-brand px-6 font-display text-sm font-semibold text-brand transition duration-200 hover:bg-brand-soft active:scale-[0.98] ${FOCUS_RING}`}
          >
            {t.maintenanceCta}
          </a>
        </div>
      </div>
    </section>
  );
}
