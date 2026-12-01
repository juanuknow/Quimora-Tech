import { SplitMask } from "./SplitMask";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { TopBar } from "./TopBar";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { getServiceBySlug } from "../lib/services-data";
import { FOCUS_RING, SITE_URL, whatsappHref, trackEvent } from "../lib/site";
import { localizePath, useLocale, type Locale, type Localized } from "../lib/i18n";
import { NewTabHint } from "./NewTabHint";

const es = {
  home: "Inicio",
  services: "Servicios",
  breadcrumbLabel: "Ruta de navegación",
  includes: "Qué incluye",
  ctaTitle: "¿Hablamos de tu proyecto?",
  ctaBody:
    "Te contamos qué se puede construir, en cuánto tiempo y con qué inversión — sin compromiso.",
  whatsapp: "Escribir por WhatsApp",
  whatsappMessage: (title: string) => `Hola, quiero más información sobre ${title.toLowerCase()}`,
  quote: "Solicitar cotización",
  allServices: "Ver todos los servicios",
};
const COPY: Localized<typeof es> = {
  es,
  en: {
    home: "Home",
    services: "Services",
    breadcrumbLabel: "Breadcrumb",
    includes: "What's included",
    ctaTitle: "Shall we talk about your project?",
    ctaBody:
      "We'll tell you what can be built, how long it takes and what it costs — no strings attached.",
    whatsapp: "Message us on WhatsApp",
    whatsappMessage: (title: string) =>
      `Hi, I'd like more information about ${title.toLowerCase()}`,
    quote: "Request a quote",
    allServices: "See all services",
  },
};

/**
 * Layout de una página de servicio individual (`/servicios/[slug]`).
 *
 * Reutiliza el mismo header/footer que la home (`TopBar`, `Nav`, `Footer`,
 * `FloatingWhatsApp`) — a diferencia de `LegalPage`, que usa un encabezado
 * minimalista propio porque privacidad/términos no son páginas de venta.
 * Estas sí lo son, así que llevan el navbar completo con el CTA "Cotizar".
 */
/** Breadcrumb estructurado — espeja el `<nav>` visual de abajo, misma fuente de datos. */
function breadcrumbJsonLd(title: string, slug: string, locale: Locale) {
  const t = COPY[locale];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t.home,
        item: `${SITE_URL}${localizePath("/", locale)}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t.services,
        item: `${SITE_URL}${localizePath("/#soluciones", locale)}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${SITE_URL}${localizePath(`/servicios/${slug}`, locale)}`,
      },
    ],
  };
}

export function ServiceDetail({ slug }: { slug: string }) {
  const locale = useLocale();
  const t = COPY[locale];
  const service = getServiceBySlug(slug, locale);
  const { icon: Icon, title, body, longDescription, benefits } = service;
  const paragraphs = (longDescription ?? body).split("\n\n");

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(title, slug, locale)),
        }}
      />
      <TopBar />
      <Nav />
      <main>
        <section className="border-b border-hairline bg-background">
          <div className="mx-auto max-w-[820px] px-6 py-20 md:py-24">
            <nav
              aria-label={t.breadcrumbLabel}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <a
                href={localizePath("/", locale)}
                className={`rounded-sm hover:text-brand ${FOCUS_RING}`}
              >
                {t.home}
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={localizePath("/#soluciones", locale)}
                className={`rounded-sm hover:text-brand ${FOCUS_RING}`}
              >
                {t.services}
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-foreground">{title}</span>
            </nav>

            <div className="mt-8 grid h-14 w-14 place-items-center rounded-xl bg-brand-soft text-brand">
              <Icon size={26} strokeWidth={1.8} />
            </div>
            <SplitMask
              as="h1"
              immediate
              text={title}
              className="mt-6 font-display text-3xl font-bold leading-[1.15] tracking-tight text-brand md:text-display"
            />
            <div className="mt-5 flex max-w-2xl flex-col gap-4">
              {paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-[1.7] text-foreground/80 md:text-body"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {benefits && benefits.length > 0 && (
              <>
                <h2 className="mt-10 font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {t.includes}
                </h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {benefits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-ui text-foreground/85">
                      <Check size={18} className="mt-0.5 shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {/* CTA */}
            <div className="mt-12 rounded-2xl border border-hairline bg-brand-soft/40 p-8 text-center md:p-10">
              <SplitMask
                text={t.ctaTitle}
                className="font-display text-xl font-semibold text-brand md:text-subhead"
              />
              <p className="mx-auto mt-3 max-w-md text-sm leading-[1.7] text-foreground/75">
                {t.ctaBody}
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={whatsappHref(t.whatsappMessage(title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("contact", { method: "whatsapp", location: `servicio-${slug}` })
                  }
                  className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-cta px-6 font-display text-sm font-semibold text-white transition duration-200 hover:bg-cta-hover sm:w-auto active:scale-[0.98] ${FOCUS_RING}`}
                >
                  {t.whatsapp}
                  <ArrowRight size={16} />
                  <NewTabHint />
                </a>
                <a
                  href={localizePath("/#contacto", locale)}
                  className={`inline-flex h-12 w-full items-center justify-center rounded-md border-2 border-brand px-6 font-display text-sm font-semibold text-brand transition duration-200 hover:bg-brand-soft sm:w-auto active:scale-[0.98] ${FOCUS_RING}`}
                >
                  {t.quote}
                </a>
              </div>
            </div>

            <a
              href={localizePath("/#soluciones", locale)}
              className={`mt-8 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-brand ${FOCUS_RING}`}
            >
              <ArrowLeft size={16} />
              {t.allServices}
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
