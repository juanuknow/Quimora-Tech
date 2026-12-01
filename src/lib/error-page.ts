import {
  DEFAULT_LOCALE,
  HTML_LANG,
  localizePath,
  splitLocale,
  type Locale,
  type Localized,
} from "./i18n";

/**
 * Página de error 500 renderizada por el servidor cuando falla el SSR.
 *
 * Es HTML autónomo a propósito: si el SSR falló, no se puede depender de React
 * ni de la hoja de estilos de la app. Por eso lleva su propio <style> y NO usa
 * JavaScript ni atributos de evento (`onclick`): "Intentar de nuevo" es un
 * enlace a la misma URL, que recarga la página sin ejecutar código. Así
 * tampoco se rompe si algún día se activa una CSP sin `unsafe-inline` para
 * scripts (el <style> sí requeriría un hash o `style-src 'unsafe-inline'`).
 *
 * El idioma se deduce de la URL que falló (`/en/…` → inglés).
 */
const COPY = {
  es: {
    title: "Esta página no cargó",
    body: "Algo falló de nuestro lado. Puedes intentarlo de nuevo o volver al inicio.",
    retry: "Intentar de nuevo",
    home: "Volver al inicio",
  },
  en: {
    title: "This page didn't load",
    body: "Something went wrong on our end. You can try again or go back to the home page.",
    retry: "Try again",
    home: "Back to home",
  },
} satisfies Localized<Record<string, string>>;

/** Idioma de una petición a partir de su URL; español si la URL no se puede leer. */
export function localeFromRequest(request: Request): Locale {
  try {
    return splitLocale(new URL(request.url).pathname).locale;
  } catch {
    return DEFAULT_LOCALE;
  }
}

export function renderErrorPage(locale: Locale = DEFAULT_LOCALE): string {
  const t = COPY[locale];
  return `<!doctype html>
<html lang="${HTML_LANG[locale]}">
  <head>
    <meta charset="utf-8" />
    <title>${t.title} · Quimora Tech</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a { display: inline-flex; align-items: center; justify-content: center; min-height: 2.75rem; padding: 0 1rem; border-radius: 0.375rem; font: inherit; text-decoration: none; border: 1px solid transparent; box-sizing: border-box; }
      a:focus-visible { outline: 2px solid #111; outline-offset: 2px; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <main class="card">
      <h1>${t.title}</h1>
      <p>${t.body}</p>
      <div class="actions">
        <a class="primary" href="">${t.retry}</a>
        <a class="secondary" href="${localizePath("/", locale)}">${t.home}</a>
      </div>
    </main>
  </body>
</html>`;
}
