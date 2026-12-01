import { Outlet, createFileRoute, notFound } from "@tanstack/react-router";
import { localeFromParam, routeLocale, type Localized } from "../../lib/i18n";

type SiteMeta = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImageAlt: string;
};

/** Metadatos por defecto de cada idioma; cada página puede sobrescribir título y descripción. */
const SITE_META: Localized<SiteMeta> = {
  es: {
    title: "Diseño de Páginas Web en Cali que Convierten · Quimora Tech",
    description:
      "Diseño y desarrollo de páginas web en Cali, rápidas y optimizadas para celulares, hechas a medida para convertir tus visitas en clientes reales.",
    ogTitle: "Diseño de Páginas Web en Cali · Quimora Tech",
    ogDescription:
      "Páginas web en Cali, rápidas, pensadas para celular y diseñadas para convertir visitantes en clientes reales.",
    ogImageAlt: "Quimora Tech — Páginas web que convierten visitantes en clientes reales",
  },
  en: {
    title: "Web Design in Cali, Colombia That Converts · Quimora Tech",
    description:
      "Custom website design and development from Cali, Colombia: fast, mobile-first sites built to turn your visitors into real customers.",
    ogTitle: "Web Design in Cali, Colombia · Quimora Tech",
    ogDescription:
      "Fast, mobile-first websites from Cali, Colombia, designed to turn visitors into real customers.",
    ogImageAlt: "Quimora Tech — Websites that turn visitors into real customers",
  },
};

/**
 * Layout de idioma: valida el prefijo (`/` o `/en`) y fija los metadatos por
 * defecto del idioma. Cualquier otro prefijo (`/fr`, `/es`) es un 404.
 */
export const Route = createFileRoute("/{-$locale}")({
  beforeLoad: ({ params }) => {
    if (localeFromParam(params.locale) === null) throw notFound();
  },
  head: ({ params }) => {
    const meta = SITE_META[routeLocale(params)];
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { property: "og:title", content: meta.ogTitle },
        { property: "og:description", content: meta.ogDescription },
        { property: "og:image:alt", content: meta.ogImageAlt },
      ],
    };
  },
  component: Outlet,
});
