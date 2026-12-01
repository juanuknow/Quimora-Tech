import { localizedHead, type Locale } from "./i18n";

type PageHeadInput = {
  /** Ruta sin idioma, p. ej. `/servicios/desarrollo-web`. */
  path: string;
  locale: Locale;
  /** Título completo de la pestaña (incluye "· Quimora Tech"). */
  title: string;
  description: string;
};

/**
 * `<head>` de una página indexable: título, descripción, Open Graph,
 * canonical y alternativas `hreflang` del idioma pedido. Una sola fuente para
 * que ninguna página olvide el canonical o la versión en el otro idioma.
 */
export function pageHead({ path, locale, title, description }: PageHeadInput) {
  const localized = localizedHead(path, locale);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      ...localized.meta,
    ],
    links: localized.links,
  };
}
