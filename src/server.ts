import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { localeFromRequest, renderErrorPage } from "./lib/error-page";
import { withSecurityHeaders } from "./lib/security-headers";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(
  response: Response,
  request: Request,
): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(localeFromRequest(request)), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

async function handleRequest(request: Request, env: unknown, ctx: unknown): Promise<Response> {
  try {
    const handler = await getServerEntry();
    const response = await handler.fetch(request, env, ctx);
    return await normalizeCatastrophicSsrResponse(response, request);
  } catch (error) {
    console.error(error);
    return new Response(renderErrorPage(localeFromRequest(request)), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
}

/**
 * Las cabeceras de seguridad solo se aplican al build de producción.
 * `import.meta.env.PROD` es `false` en `vite dev`, que es lo que usan el
 * servidor de desarrollo local y el preview del editor de Lovable (este último
 * muestra el sitio dentro de un iframe, que `X-Frame-Options: DENY` rompería).
 */
const applySecurityHeaders = import.meta.env.PROD
  ? withSecurityHeaders
  : (response: Response) => response;

export default {
  // Punto de salida único: toda respuesta del Worker —SSR, 404, 307 de
  // TanStack, los 500 del middleware (src/start.ts), el 500 normalizado y el
  // del `catch`— pasa por aquí, así que ninguna se queda sin cabeceras.
  async fetch(request: Request, env: unknown, ctx: unknown) {
    return applySecurityHeaders(await handleRequest(request, env, ctx));
  },
};
