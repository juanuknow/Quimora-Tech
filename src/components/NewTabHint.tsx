import { useNewTabNotice } from "../lib/new-tab";

/**
 * Aviso solo para lectores de pantalla en enlaces que abren otra pestaña
 * (texto en `src/lib/new-tab.ts`).
 *
 * Va como hijo del enlace, después de su texto visible, de modo que el nombre
 * accesible siga empezando por lo que se ve en pantalla (WCAG 2.5.3).
 */
export function NewTabHint() {
  const notice = useNewTabNotice();
  return <span className="sr-only"> {notice}</span>;
}
