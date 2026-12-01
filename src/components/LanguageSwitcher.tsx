import {
  HTML_LANG,
  LOCALES,
  localizePath,
  useLocale,
  usePathWithoutLocale,
  type Locale,
  type Localized,
} from "../lib/i18n";
import { FOCUS_RING, trackEvent } from "../lib/site";

/** Nombre de cada idioma escrito en ese mismo idioma: así lo reconoce quien no lee el actual. */
const LANGUAGE_NAME: Localized<string> = { es: "Español", en: "English" };
const GROUP_LABEL: Localized<string> = { es: "Idioma", en: "Language" };

/**
 * Selector ES / EN. Son enlaces, no un botón con estado: cada idioma tiene su
 * propia URL (`/…` y `/en/…`), así que el cambio se puede compartir, abrir en
 * otra pestaña y lo ven los buscadores. Lleva a la misma página en el otro
 * idioma y conserva la sección en la que estaba el visitante (`#ancla`).
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const path = usePathWithoutLocale();

  return (
    <nav aria-label={GROUP_LABEL[locale]} className={className}>
      <ul className="flex items-center rounded-md border border-hairline">
        {LOCALES.map((target: Locale) => {
          const isCurrent = target === locale;
          return (
            <li key={target}>
              <a
                href={localizePath(path, target)}
                hrefLang={HTML_LANG[target]}
                lang={HTML_LANG[target]}
                aria-label={LANGUAGE_NAME[target]}
                aria-current={isCurrent ? "true" : undefined}
                onClick={(e) => {
                  if (isCurrent) {
                    e.preventDefault();
                    return;
                  }
                  // El ancla solo existe en el navegador: se añade al hacer
                  // clic para caer en la misma sección del otro idioma.
                  e.currentTarget.href = `${localizePath(path, target)}${window.location.hash}`;
                  trackEvent("language_switch", { from: locale, to: target });
                }}
                className={`inline-flex h-11 min-w-11 items-center justify-center rounded-[5px] px-2 font-display text-caption font-semibold tracking-wide transition-colors duration-200 active:scale-[0.98] ${
                  isCurrent ? "bg-brand text-white" : "text-muted-foreground hover:text-brand"
                } ${FOCUS_RING}`}
              >
                {target.toUpperCase()}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
