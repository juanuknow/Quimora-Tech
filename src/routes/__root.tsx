import { Outlet, createRootRoute, useRouter, HeadContent, Scripts } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CONTACT_EMAIL, CONTACT_PHONE, FOCUS_RING, GA_MEASUREMENT_ID, SITE_URL } from "../lib/site";
import { HTML_LANG, localizePath, useLocale, type Localized } from "../lib/i18n";

type GA4Config = {
  allow_google_signals: boolean;
  allow_ad_personalization_signals: boolean;
};

// Alinea el tag con la política de privacidad: no compartir señales para publicidad.
const GA4_CONFIG: GA4Config = {
  allow_google_signals: false,
  allow_ad_personalization_signals: false,
};

/** Botón primario de las páginas de sistema (404 / error), con el mismo
 *  lenguaje visual que los CTA de la landing: alto táctil y foco visible. */
const SYSTEM_BUTTON = `inline-flex h-11 items-center justify-center rounded-md bg-cta px-5 font-display text-sm font-semibold text-white transition duration-200 hover:bg-cta-hover active:scale-[0.98] ${FOCUS_RING}`;

const SYSTEM_COPY = {
  es: {
    notFoundTitle: "No encontramos esta página",
    notFoundBody: "La página que buscas no existe o fue movida a otra dirección.",
    errorTitle: "Esta página no cargó",
    errorBody: "Algo falló de nuestro lado. Puedes intentarlo de nuevo o volver al inicio.",
    retry: "Intentar de nuevo",
    home: "Volver al inicio",
  },
  en: {
    notFoundTitle: "We couldn't find this page",
    notFoundBody: "The page you're looking for doesn't exist or has moved to another address.",
    errorTitle: "This page didn't load",
    errorBody: "Something went wrong on our end. You can try again or go back to the home page.",
    retry: "Try again",
    home: "Back to home",
  },
} satisfies Localized<Record<string, string>>;

function NotFoundComponent() {
  const locale = useLocale();
  const t = SYSTEM_COPY[locale];
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-brand">404</h1>
        <h2 className="mt-4 font-display text-xl font-semibold text-foreground">
          {t.notFoundTitle}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.notFoundBody}</p>
        <div className="mt-6">
          <a href={localizePath("/", locale)} className={SYSTEM_BUTTON}>
            {t.home}
          </a>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const locale = useLocale();
  const t = SYSTEM_COPY[locale];
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold tracking-tight text-foreground">
          {t.errorTitle}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.errorBody}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className={SYSTEM_BUTTON}
          >
            {t.retry}
          </button>
          <a
            href={localizePath("/", locale)}
            className={`inline-flex h-11 items-center justify-center rounded-md border-2 border-brand bg-background px-5 font-display text-sm font-semibold text-brand transition duration-200 hover:bg-brand-soft active:scale-[0.98] ${FOCUS_RING}`}
          >
            {t.home}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // Título, descripción, og:title/description/locale/image:alt y canonical
      // dependen del idioma: los fija `routes/{-$locale}/route.tsx` y cada página.
      { name: "author", content: "Quimora Tech" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Quimora Tech" },
      { property: "og:image", content: "https://quimoratech.com/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://quimoratech.com/og-image.png" },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      // Self-hosted fonts (see @font-face in styles.css); preloaded to avoid FOUT.
      {
        rel: "preload",
        href: "/fonts/inter-variable.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/space-grotesk-variable.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const STRUCTURED_DATA_COPY: Localized<{ description: string; serviceType: string[] }> = {
  es: {
    description:
      "Agencia de diseño y desarrollo web. Creamos sitios ultra-rápidos, mobile-first y optimizados para convertir visitantes en clientes.",
    serviceType: ["Diseño web", "Desarrollo web", "Optimización de conversión", "SEO"],
  },
  en: {
    description:
      "Web design and development agency. We build ultra-fast, mobile-first websites optimized to turn visitors into customers.",
    serviceType: ["Web design", "Web development", "Conversion optimization", "SEO"],
  },
};

const STRUCTURED_DATA_BASE = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Quimora Tech",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  telephone: CONTACT_PHONE,
  email: CONTACT_EMAIL,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cali",
    addressRegion: "Valle del Cauca",
    addressCountry: "CO",
  },
  // Horario de atención: debe coincidir con BUSINESS_HOURS (lun–vie, 8–18).
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
  knowsLanguage: ["es", "en"],
  areaServed: [
    { "@type": "City", name: "Cali" },
    { "@type": "State", name: "Valle del Cauca" },
    { "@type": "Country", name: "Colombia" },
  ],
};

function RootShell({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const structuredData = { ...STRUCTURED_DATA_BASE, ...STRUCTURED_DATA_COPY[locale] };
  return (
    <html lang={HTML_LANG[locale]}>
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* Google Analytics 4 — solo se carga cuando GA_MEASUREMENT_ID está definido. */}
        {GA_MEASUREMENT_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}',${JSON.stringify(GA4_CONFIG)});`,
              }}
            />
          </>
        )}
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  // Required: nested routes render here. Removing <Outlet /> breaks all child routes.
  return <Outlet />;
}
