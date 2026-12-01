import { Mail, ArrowUp } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { NewTabHint } from "./NewTabHint";
import { useNewTabNotice } from "../lib/new-tab";
import { getVerticals } from "../lib/verticals-data";
import { localizePath, useLocale, type Localized } from "../lib/i18n";
import {
  LIGHT_RING,
  CONTACT_EMAIL,
  WHATSAPP_NUMBER_2,
  trackEvent,
  whatsappHref,
} from "../lib/site";

/* -------------------- Footer -------------------- */
type FooterLinkId =
  | "top"
  | "showcase"
  | "soluciones"
  | "servicios"
  | "nosotros"
  | "precios"
  | "faq"
  | "contacto";
type FooterColumnId = "navegacion" | "empresa";

/** Columnas y destinos (sin idioma: se localizan al renderizar). */
const FOOTER_NAV: readonly { id: FooterColumnId; links: readonly FooterLinkId[] }[] = [
  // "soluciones": mismo destino que "Servicios" en el navbar (el catálogo real).
  {
    id: "navegacion",
    links: ["top", "showcase", "soluciones", "servicios", "nosotros", "precios"],
  },
  { id: "empresa", links: ["faq", "contacto"] },
];

const es = {
  tagline:
    "Diseñamos y desarrollamos sitios web que convierten visitantes en clientes reales. Rápidos, medibles y hechos para crecer.",
  whatsappMessage: "Hola, quiero más información",
  line1: "WhatsApp línea 1",
  line2: "WhatsApp línea 2",
  line1Label: "Escribir por WhatsApp, línea 1",
  line2Label: "Escribir por WhatsApp, línea 2",
  footerLabel: (title: string) => `Pie de página: ${title}`,
  columns: { navegacion: "Navegación", empresa: "Empresa" } as Record<FooterColumnId, string>,
  links: {
    top: "Inicio",
    showcase: "Proyectos",
    soluciones: "Servicios",
    servicios: "Por qué Quimora Tech",
    nosotros: "Cómo trabajamos",
    precios: "Precios",
    faq: "Preguntas Frecuentes",
    contacto: "Contacto",
  } as Record<FooterLinkId, string>,
  industries: "Soluciones por industria",
  contact: "Contacto",
  rights: "© 2026 Quimora Tech. Todos los derechos reservados.",
  privacy: "Privacidad",
  terms: "Términos",
  backToTop: "Volver arriba",
  top: "Arriba",
};
const COPY: Localized<typeof es> = {
  es,
  en: {
    tagline:
      "We design and build websites that turn visitors into real customers. Fast, measurable and built to grow.",
    whatsappMessage: "Hi, I'd like more information",
    line1: "WhatsApp line 1",
    line2: "WhatsApp line 2",
    line1Label: "Message us on WhatsApp, line 1",
    line2Label: "Message us on WhatsApp, line 2",
    footerLabel: (title) => `Footer: ${title}`,
    columns: { navegacion: "Navigation", empresa: "Company" },
    links: {
      top: "Home",
      showcase: "Projects",
      soluciones: "Services",
      servicios: "Why Quimora Tech",
      nosotros: "How we work",
      precios: "Pricing",
      faq: "FAQ",
      contacto: "Contact",
    },
    industries: "Solutions by industry",
    contact: "Contact",
    rights: "© 2026 Quimora Tech. All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
    backToTop: "Back to top",
    top: "Top",
  },
};

export function Footer() {
  const locale = useLocale();
  const t = COPY[locale];
  const newTabNotice = useNewTabNotice();
  const href = (path: string) => localizePath(path, locale);

  /** Enlaces a las páginas de industria (`/para/[slug]`) — refuerza el SEO
   *  interno y evita que queden huérfanas fuera del sitemap. */
  const industryLinks = getVerticals(locale).map((v) => ({
    href: href(`/para/${v.slug}`),
    label: v.name.charAt(0).toUpperCase() + v.name.slice(1),
  }));

  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-20">
        {/* 5 columnas necesitan más ancho del que hay en el arranque de "md"
            (768px) sin que el correo de contacto se desborde — grid-cols-2
            de paso en md, y la disposición final solo desde "lg" (1024px). */}
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.85fr_0.85fr_0.85fr_1fr] lg:gap-x-12">
          {/* Brand column */}
          <div>
            <a
              href={href("/#top")}
              className={`inline-flex items-center gap-2.5 rounded-md ${LIGHT_RING}`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-md bg-white p-1">
                <img src="/images/logo-mark.png" alt="" className="h-full w-full object-contain" />
              </span>
              <span className="font-display text-body font-semibold tracking-tight">
                Quimora Tech
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-[1.7] text-white/55">{t.tagline}</p>
            <a
              href={whatsappHref(t.whatsappMessage)}
              onClick={() => trackEvent("contact", { method: "whatsapp", location: "footer" })}
              target="_blank"
              rel="noopener noreferrer"
              className={`tilt-card mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-sm font-semibold text-brand-dark transition-colors hover:bg-white/90 ${LIGHT_RING}`}
            >
              <WhatsAppIcon size={16} />
              {t.line1}
              <NewTabHint />
            </a>
          </div>

          {/* Nav columns */}
          {FOOTER_NAV.map((col) => (
            <nav key={col.id} aria-label={t.footerLabel(t.columns[col.id])}>
              <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-white/55">
                {t.columns[col.id]}
              </h3>
              <ul className="mt-3 flex flex-col text-sm text-white/65">
                {col.links.map((id) => (
                  <li key={id}>
                    <a
                      href={href(`/#${id}`)}
                      className={`flex min-h-11 items-center rounded-sm transition hover:text-white active:scale-[0.98] ${LIGHT_RING}`}
                    >
                      {t.links[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Industry column */}
          <nav aria-label={t.footerLabel(t.industries)}>
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-white/55">
              {t.industries}
            </h3>
            <ul className="mt-3 flex flex-col text-sm text-white/65">
              {industryLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`flex min-h-11 items-center rounded-sm transition hover:text-white active:scale-[0.98] ${LIGHT_RING}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact column */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-white/55">
              {t.contact}
            </h3>
            <ul className="mt-3 flex flex-col gap-1 text-sm text-white/65">
              <li>
                <a
                  href={whatsappHref(t.whatsappMessage)}
                  onClick={() => trackEvent("contact", { method: "whatsapp", location: "footer" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.line1Label} ${newTabNotice}`}
                  className={`inline-flex min-h-11 items-center gap-3 rounded-sm transition hover:text-white active:scale-[0.98] ${LIGHT_RING}`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5">
                    <WhatsAppIcon size={15} />
                  </span>
                  {t.line1}
                  <NewTabHint />
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref(t.whatsappMessage, WHATSAPP_NUMBER_2)}
                  onClick={() =>
                    trackEvent("contact", { method: "whatsapp", location: "footer-linea-2" })
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.line2Label} ${newTabNotice}`}
                  className={`inline-flex min-h-11 items-center gap-3 rounded-sm transition hover:text-white active:scale-[0.98] ${LIGHT_RING}`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5">
                    <WhatsAppIcon size={15} />
                  </span>
                  {t.line2}
                  <NewTabHint />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className={`inline-flex min-h-11 items-center gap-3 rounded-sm transition hover:text-white active:scale-[0.98] ${LIGHT_RING}`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5">
                    <Mail size={15} />
                  </span>
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-1 px-6 py-3 text-xs text-white/60 md:flex-row md:px-10">
          <p>{t.rights}</p>
          <div className="flex items-center gap-6">
            <a
              href={href("/privacidad")}
              className={`flex min-h-11 items-center rounded-sm transition hover:text-white active:scale-[0.98] ${LIGHT_RING}`}
            >
              {t.privacy}
            </a>
            <a
              href={href("/terminos")}
              className={`flex min-h-11 items-center rounded-sm transition hover:text-white active:scale-[0.98] ${LIGHT_RING}`}
            >
              {t.terms}
            </a>
            <a
              href={href("/#top")}
              aria-label={t.backToTop}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm transition hover:text-white active:scale-[0.98] ${LIGHT_RING}`}
            >
              {t.top}
              <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
