import { useLocale, type Localized } from "./i18n";

/**
 * Aviso solo para lectores de pantalla en enlaces que abren otra pestaña
 * (`target="_blank"`): quien navega con tecnología asistiva no ve el cambio de
 * contexto y, sin este texto, no puede anticiparlo (WCAG 3.2.5, G201).
 */
export const NEW_TAB_NOTICES: Localized<string> = {
  es: "(se abre en una pestaña nueva)",
  en: "(opens in a new tab)",
};

/** Aviso en el idioma de la página, para componerlo dentro de un `aria-label`. */
export function useNewTabNotice(): string {
  return NEW_TAB_NOTICES[useLocale()];
}
