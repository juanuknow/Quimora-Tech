import { useRouterState } from "@tanstack/react-router";
import { SITE_URL } from "./site";

/**
 * Idiomas del sitio. El idioma va en la URL (no en una cookie) para que cada
 * versión sea indexable y compartible: `/…` es español (por defecto, sin
 * prefijo, conserva las URLs ya publicadas) y `/en/…` es inglés.
 *
 * Las rutas viven en `src/routes/{-$locale}/`: el segmento opcional resuelve
 * ambos idiomas con un solo archivo por página.
 */
export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

/** Un valor por idioma. El tipo obliga a que ninguna traducción quede faltando. */
export type Localized<T> = Readonly<Record<Locale, T>>;

/** Prefijo de URL de cada idioma; el idioma por defecto no lleva prefijo. */
const PREFIX: Localized<string> = { es: "", en: "/en" };

export const HTML_LANG: Localized<string> = { es: "es-CO", en: "en" };
export const OG_LOCALE: Localized<string> = { es: "es_CO", en: "en_US" };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/**
 * Valor del parámetro `{-$locale}` → idioma. Devuelve `null` si la URL no es
 * válida: un prefijo desconocido (`/fr/…`) o el idioma por defecto escrito de
 * forma explícita (`/es/…`, que duplicaría el contenido de `/…`).
 */
export function localeFromParam(param: string | undefined): Locale | null {
  if (param === undefined) return DEFAULT_LOCALE;
  return param !== DEFAULT_LOCALE && isLocale(param) ? param : null;
}

/** Idioma de una ruta ya validada por el layout `{-$locale}`. */
export function routeLocale(params: { locale?: string }): Locale {
  return localeFromParam(params.locale) ?? DEFAULT_LOCALE;
}

/** Separa el idioma de un pathname: `/en/servicios/x` → `{ en, /servicios/x }`. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  for (const locale of LOCALES) {
    const prefix = PREFIX[locale];
    if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return { locale, path: pathname.slice(prefix.length) || "/" };
    }
  }
  return { locale: DEFAULT_LOCALE, path: pathname };
}

/**
 * Ruta sin idioma → ruta del idioma pedido. Acepta un ancla al final:
 * `localizePath("/#contacto", "en")` → `/en#contacto`.
 */
export function localizePath(path: string, locale: Locale): string {
  const prefix = PREFIX[locale];
  if (!prefix) return path;
  if (path === "/") return prefix;
  if (path.startsWith("/#")) return `${prefix}${path.slice(1)}`;
  return `${prefix}${path}`;
}

/** Idioma de la página actual. Se deriva de la URL, así que también sirve en el 404. */
export function useLocale(): Locale {
  return useRouterState({ select: (s) => splitLocale(s.location.pathname).locale });
}

/** Ruta actual sin el prefijo de idioma (para el selector y el estado activo del navbar). */
export function usePathWithoutLocale(): string {
  return useRouterState({ select: (s) => splitLocale(s.location.pathname).path });
}

/** Enlaces `<head>` de una página: canonical, `og:url` y alternativas `hreflang`. */
export function localizedHead(path: string, locale: Locale) {
  const url = `${SITE_URL}${localizePath(path, locale)}`;
  return {
    meta: [
      { property: "og:url", content: url },
      { property: "og:locale", content: OG_LOCALE[locale] },
    ],
    links: [
      { rel: "canonical", href: url },
      ...LOCALES.map((l) => ({
        rel: "alternate",
        hrefLang: HTML_LANG[l],
        href: `${SITE_URL}${localizePath(path, l)}`,
      })),
      {
        rel: "alternate",
        hrefLang: "x-default",
        href: `${SITE_URL}${localizePath(path, DEFAULT_LOCALE)}`,
      },
    ],
  };
}
