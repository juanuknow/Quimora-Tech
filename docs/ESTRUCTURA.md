# Estructura del repositorio

Mapa de cómo está distribuido todo en `quimoratech.com`. Para el "por qué" de las
decisiones de diseño y los estándares de código, ver [`CLAUDE.md`](../CLAUDE.md).

## 1. Flujo de trabajo y ramas

- **`main` es producción.** El trabajo va en ramas locales temporales `tipo/descripcion`;
  los cambios visibles se publican para obtener una vista previa y las ramas se eliminan
  tras integrarse.
- El repositorio está conectado a **Lovable**: los commits a `main` se sincronizan
  con su editor. Por eso **no se reescribe historia** (sin `push --force`, ni
  `rebase`/`amend`/`squash` de commits ya publicados) y no se renombra la rama.
  Ver [`AGENTS.md`](../AGENTS.md).
- Convención: Conventional Commits en minúscula (`fix:`, `feat:`, `docs:`); el
  mensaje explica el porqué, el riesgo y cómo se verificó.

## 2. Árbol de carpetas

```
.
├── src/                      Código de la aplicación
│   ├── routes/               Páginas (enrutado por archivos de TanStack Start)
│   ├── components/           Componentes de React (una sección = un archivo)
│   ├── lib/                  Datos, hooks y utilidades compartidas
│   ├── router.tsx            Creación del router
│   ├── server.ts             Entrada SSR (envuelve errores; la usa Nitro)
│   ├── start.ts              Arranque de TanStack Start
│   ├── routeTree.gen.ts      ⚠ Generado automáticamente, no editar a mano
│   └── styles.css            Tailwind v4: tokens, tipografía, animaciones
├── public/                   Estáticos servidos tal cual
│   ├── _headers              Cabeceras de los ESTÁTICOS (caché y seguridad); no llegan al HTML SSR (ver §7)
│   ├── fonts/                Inter y Space Grotesk (variables, autoalojadas)
│   ├── images/               Capturas del showcase (webp) y logo
│   ├── og-image.png          Imagen Open Graph 1200×630
│   ├── favicon.ico · robots.txt · sitemap.xml
├── docs/                     Documentación del proyecto
│   ├── ESTRUCTURA.md         Este archivo
│   ├── PLANTILLA_CASO_DE_EXITO.md
│   └── assets/               Imágenes fuente (no se sirven en el sitio)
├── .claude/                  Configuración de Claude Code para este repo
│   ├── launch.json           Servidor de desarrollo (puerto 8080)
│   └── skills/               Guías de diseño y revisión usadas por el asistente
├── .lovable/                 Metadatos del proyecto en Lovable
├── CLAUDE.md                 Instrucciones y estándares del proyecto
├── AGENTS.md                 Aviso de integración con Lovable
├── wrangler.jsonc            Configuración del Worker en Cloudflare
├── vite.config.ts            Config vía @lovable.dev/vite-tanstack-config
├── package.json              Scripts y dependencias
├── bun.lock                  Lockfile único de Bun (ver sección 7)
├── tsconfig.json · eslint.config.js · .prettierrc · .prettierignore
└── .gitignore
```

No se versionan (están en `.gitignore`): `node_modules/`, `.output/`, `.tanstack/`,
`.wrangler/` y `graphify-out/` (caché generada de graphify; se regenera con `/graphify`).

## 3. Rutas (`src/routes/`)

Todas las páginas viven bajo `{-$locale}/`, un segmento opcional de idioma: cada
archivo sirve la URL en español (sin prefijo) y la misma en inglés con `/en`.

| Archivo (`{-$locale}/…`) | URL (español · inglés)                    | Contenido                                                                                                                                                     |
| ------------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `../__root.tsx`          | (todas)                                   | Layout raíz: `<html lang>`, meta comunes, schema.org, 404 y página de error                                                                                   |
| `route.tsx`              | (todas)                                   | Layout de idioma: valida el prefijo (`/es` y otros dan 404) y fija título y descripción por defecto del idioma                                                |
| `index.tsx`              | `/` · `/en`                               | Landing: solo compone las secciones (ver sección 4)                                                                                                           |
| `privacidad.tsx`         | `/privacidad` · `/en/privacidad`          | Política de privacidad (Ley 1581); en inglés es traducción de cortesía y prevalece el español                                                                 |
| `terminos.tsx`           | `/terminos` · `/en/terminos`              | Términos y condiciones                                                                                                                                        |
| `servicios/*.tsx`        | `/servicios/<slug>` · `/en/servicios/<…>` | 6 páginas de servicio: `desarrollo-web`, `landing-pages`, `tiendas-online`, `sistemas-de-inventario`, `sistemas-de-facturacion`, `automatizacion-de-procesos` |
| `para/*.tsx`             | `/para/<rubro>` · `/en/para/<rubro>`      | 4 páginas por tipo de negocio: `tiendas`, `restaurantes`, `clinicas`, `inmobiliarias`                                                                         |

Los slugs no se traducen: la versión en inglés usa la misma ruta con `/en` delante.
Cada ruta de `servicios/` y `para/` es un archivo delgado: arma su `<head>` con
`pageHead()` (título, descripción, Open Graph, canonical y `hreflang`) y delega el
cuerpo en una plantilla compartida (`ServiceDetail` o `VerticalDetail`) alimentada
por `src/lib/`.

### Idiomas (`src/lib/i18n.ts`)

- El idioma va en la URL, no en una cookie: cada versión es indexable y compartible.
  Español es el idioma por defecto y conserva las URLs ya publicadas.
- `useLocale()` da el idioma de la página; `localizePath("/#contacto", locale)` convierte
  un enlace interno (`/en#contacto`). Todo enlace absoluto interno pasa por ahí.
- Los textos de cada componente viven en el propio archivo:
  `const es = {…}; const COPY: Localized<typeof es> = { es, en: {…} }`. El tipo obliga a
  que ninguna traducción falte. Los módulos de datos separan lo fijo (ids, iconos,
  slugs) de los textos por idioma.
- `LanguageSwitcher` (en el navbar, también en móvil) enlaza a la misma página en el
  otro idioma y conserva la sección (`#ancla`).
- El sitemap lista ambas versiones con sus alternativas `hreflang`.

> El slug `sistemas-de-facturacion` se conserva aunque el servicio se llama ahora
> "Control de ventas, caja y cotizaciones", para no romper el sitemap ni enlaces
> ya indexados.

## 4. Componentes (`src/components/`)

**Regla:** una sección = un archivo. `routes/index.tsx` solo las ordena.

### Orden de la landing (`/`)

| Posición | Sección                               | Componente          |
| -------- | ------------------------------------- | ------------------- |
| 1        | Presentación                          | `Hero`              |
| 2        | Proyectos                             | `Showcase3D`        |
| 3        | Servicios                             | `SoftwareSolutions` |
| 4        | Por qué Quimora Tech                  | `WhyQuimora`        |
| 5        | Cómo trabajamos                       | `Timeline`          |
| 6        | Precios                               | `Pricing`           |
| 7        | Orientación (diagnóstico y auditoría) | `Guidance`          |
| 8        | Preguntas frecuentes                  | `FAQ`               |
| 9        | Contacto                              | `Contact`           |

Los fondos de secciones contiguas alternan (blanco, gris, oscuro) para que no se
fundan entre sí; al mover una sección, revisar sus vecinas. Las seis secciones
enlazadas en el navbar (`top`, `showcase`, `soluciones`, `nosotros`, `precios`,
`contacto`) deben conservar su orden relativo: el scroll-spy de `Nav` depende de él.

### Por función

| Grupo                     | Componentes                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Estructura del sitio      | `TopBar`, `Nav`, `Footer`, `FloatingWhatsApp`, `WhatsAppIcon`, `NewTabHint`, `ReadingProgress`                                                                                                                                                                                                                                                                                                      |
| Secciones de la landing   | `Hero`, `Showcase3D`, `SoftwareSolutions`, `WhyQuimora`, `Timeline`, `Pricing`, `Guidance`, `FAQ`, `Contact`                                                                                                                                                                                                                                                                                        |
| Diagnóstico (lead magnet) | `Guidance` (dos opciones, con anclas `#diagnostico` y `#auditoria`), `DiagnosisDialog` (ventana única: 5 preguntas, resultado, WhatsApp y copiar), `FloatingDiagnosis` (comenzar o, tras terminar, ver el resultado y volver a empezar). La sección y el flotante usan `requestDiagnosis()`, sin preselección de negocio ni apertura automática. El primer negocio se elige dentro del cuestionario |
| Catálogo de soluciones    | `SoftwareSolutions` (sección: cabecera, catálogo y CTA), `SolutionsCatalog` (3 pestañas con teclado), `SolutionCard` (tarjeta), `SolutionsVisual` (ilustración SVG de tienda online en navegador y móvil)                                                                                                                                                                                           |
| Portafolio                | `Showcase3D` (caso destacado), `ShowcaseGallery` (capturas con pestañas), `BrowserChrome` (marco de navegador y barra de ventana), `DesktopAppChrome` (marco de aplicación de escritorio)                                                                                                                                                                                                           |
| Plantillas de página      | `ServiceDetail` (`/servicios/*`), `VerticalDetail` (`/para/*`), `LegalPage` (`/privacidad`, `/terminos`)                                                                                                                                                                                                                                                                                            |
| Movimiento reutilizable   | `Reveal` (entrada escalonada al verse)                                                                                                                                                                                                                                                                                                                                                              |

## 5. Datos y utilidades (`src/lib/`)

| Archivo                             | Responsabilidad                                                                                                                                                                                                                                                                                         |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `site.ts`                           | **Fuente única** de contacto (WhatsApp, correo, teléfonos), `SITE_URL`, endpoint de Formspree, ID de Google Analytics, `trackEvent` y los anillos de foco `FOCUS_RING` / `LIGHT_RING`. No hardcodear estos valores en componentes.                                                                      |
| `i18n.ts`                           | Idiomas (`es`, `en`), tipo `Localized<T>`, `useLocale()`, `localizePath()`, `splitLocale()` y los enlaces `canonical`/`hreflang` de cada página                                                                                                                                                         |
| `page-head.ts`                      | `pageHead()`: `<head>` completo de una página indexable en el idioma pedido                                                                                                                                                                                                                             |
| `services-data.ts`                  | Catálogo de servicios y soluciones por idioma (`getServices(locale)`), y las 3 categorías del catálogo (`getServiceCategories(locale)`); cada servicio declara un `id` estable (`ServiceId`) y su `category` (alimenta `SolutionsCatalog`, `ServiceDetail`, `Nav`, `Footer` y el motor del diagnóstico) |
| `pricing-data.ts`                   | **Fuente única** de los planes de la sección Precios (`PLANS`, `PLAN_INCLUDES`); la usan `Pricing` y, sin precios, el motor del diagnóstico (componentes del plan Emprendedor)                                                                                                                          |
| `verticals-data.ts`                 | Contenido de las páginas por rubro `/para/*` (alimenta `VerticalDetail`)                                                                                                                                                                                                                                |
| `diagnosis.ts`                      | Tipos de negocio del Diagnóstico, texto de apoyo aprobado (`DIAGNOSIS_INTRO`) y `requestDiagnosis({ source, showLastResult? })`, el único punto de apertura de la ventana                                                                                                                               |
| `diagnosis-engine.ts`               | Motor puro del Diagnóstico (sin React ni DOM): opciones de las preguntas 2–5, `recommend()` (reglas R-P, R-K, R-C y R-N de `specs/001-diagnostico-captacion/spec.md`) y `buildWhatsAppMessage()`. Sin precios ni plazos                                                                                 |
| `diagnosis-result.ts`               | Últimas respuestas terminadas en la visita (`sessionStorage` `qt:diagnosis-last-answers`, con respaldo en memoria); alimenta `FloatingDiagnosis` y `DiagnosisDialog`                                                                                                                                    |
| `hooks.ts`                          | `useInView` (disparar al entrar en pantalla) y `useTilt` (inclinación 3D con el cursor)                                                                                                                                                                                                                 |
| `error-capture.ts`, `error-page.ts` | Captura de errores en SSR y página de error genérica                                                                                                                                                                                                                                                    |
| `lovable-error-reporting.ts`        | Integración de reporte de errores de Lovable                                                                                                                                                                                                                                                            |

## 6. Estilos y animación (`src/styles.css`)

- **Tokens en `@theme`:** colores (base monocromática zinc + acento `--accent-teal` solo decorativo u oscuro, ver `CLAUDE.md` §Identidad Visual), escala tipográfica
  (`text-note` … `text-display-xl`) y curvas (`ease-out-strong`, `ease-in-out-strong`).
- **Animaciones:** `@keyframes` nombrados (`rise-in`, `draw-stroke`, `reading-progress`…)
  y, al final, el bloque `prefers-reduced-motion` que las desactiva.
- Reglas de movimiento: solo `transform`/`opacity`, sin `transition-all`, interfaz
  por debajo de 300 ms, y siempre contemplar movimiento reducido.

## 7. Despliegue y build

- **Build:** `vite build` (Nitro, destino Cloudflare) genera `.output/`.
- **Hosting:** Cloudflare Workers. El Worker de producción se llama `quimoratech`.
  `wrangler.jsonc` conserva el nombre antiguo `juanuknow-conversion-craft-96`;
  Workers Builds lo sustituye al desplegar. Alinear el archivo queda pendiente
  como cambio de riesgo alto.
- **Vista previa por rama:** Cloudflare Workers Builds compila cada rama publicada
  y la sirve en `https://<rama>-quimoratech.<subdominio>.workers.dev` (las barras
  del nombre de rama se convierten en guiones). La vista previa es pública para
  quien tenga la URL y lleva `X-Robots-Tag: noindex`; no afecta a producción.
  Incidencia del 2026-11-10: Workers Builds no compiló dos push consecutivos a
  `main` (`084e672`, integrado por fast-forward tras su vista previa, y
  `dbb4dd4`, un commit nuevo), con la configuración de compilaciones intacta.
  Causa no determinada. El cambio se publicó promocionando desde el panel de
  Cloudflare la versión ya compilada para la vista previa (Implementaciones →
  Promocionar versión), acción que requiere autorización expresa del
  responsable. Tras cada push a `main` se comprueba que exista su compilación
  (V9).
- Si un push no genera compilación en Workers Builds en 10 minutos, relanzarla con el disparador correspondiente (producción o “Implementar ramas de no producción”) desde el panel o la API de Cloudflare, indicando rama y commit. Ocurrió el 10 y el 11/11/2026.
- Tras integrar en main, confirmar que Workers Builds compiló `main` para ese commit. Si el commit ya se compiló antes en su rama de vista previa, puede no compilarse en main (10 y 11/11/2026): en ese caso promover la versión de la rama desde Implementaciones o relanzar el disparador de producción. Hipótesis no confirmada.
- **Dominio:** `quimoratech.com`.
- **Cabeceras HTTP:** `public/_headers` solo se aplica a Static Assets; el HTML SSR,
  las redirecciones y los errores reciben sus cabeceras desde
  `src/lib/security-headers.ts`, mediante `src/server.ts` solo en producción.
  - El Worker añade las cuatro cabeceras previas, HSTS con el mismo valor que los
    estáticos y `Content-Security-Policy` activa, idéntica a la CSP de
    `public/_headers`.
  - Todo origen externo nuevo exige actualizar la política en
    `src/lib/security-headers.ts` y `public/_headers` en el mismo cambio; de lo
    contrario, el navegador lo bloqueará.
  - Se conservan `'unsafe-inline'` por compatibilidad. Nonces y un endpoint de
    reportes quedan como mejoras futuras. No se altera la vista previa de
    Lovable: el wrapper sigue desactivado en desarrollo.
  - Los archivos sin hash en el nombre (`/fonts`, `/images`, `/videos` — regla pendiente de retirar —, `favicon.ico`,
    `og-image.png`) llevan `Cache-Control: max-age=3600, stale-while-revalidate=86400`:
    si se reemplaza uno conservando el nombre, tarda como máximo ~1 h en verse (más una
    vista intermedia con la copia vieja, de ≤25 h). Solo `/assets/*` (con hash) es `immutable`.
- **Gestor único:** Bun; `bun.lock` es el único lockfile versionado.
  Producción compila con Bun 1.4.4 (Cloudflare Workers Builds).
  Desarrollo y verificación usan `bun install --frozen-lockfile`.
  Cloudflare Workers Builds instala con ese comando y construye con `bun run build`.
  Su comando de publicación existente, `npx wrangler deploy`, se conserva; no se
  ejecuta sin autorización. Lovable usa `bun.lock`.
  El campo `packageManager` no está declarado; fijarlo se evaluará por separado.

## 8. Comandos

```bash
bun install --frozen-lockfile # instalar las versiones fijadas
bun run dev                   # servidor de desarrollo (http://localhost:8080)
bun run build                 # build de producción
bunx tsc --noEmit             # comprobación de tipos
bun run lint                  # ESLint
bunx prettier --check src     # comprobar formato; no aplicar cambios masivos
```

## 9. Dónde cambiar cada cosa

| Quiero…                                                      | Edito…                                                                                                                    |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Cambiar teléfono, correo, WhatsApp o endpoint del formulario | `src/lib/site.ts`                                                                                                         |
| Añadir o editar un servicio                                  | `src/lib/services-data.ts` (base + textos `es` y `en`) (+ una ruta en `src/routes/{-$locale}/servicios/` si tiene página) |
| Añadir una página por rubro                                  | `src/lib/verticals-data.ts` (textos `es` y `en`) + una ruta en `src/routes/{-$locale}/para/`                              |
| Cambiar un texto de la web                                   | El objeto `COPY` del componente (o el módulo de `src/lib/`): editar `es` **y** `en`                                       |
| Añadir un idioma                                             | `LOCALES` y `PREFIX` en `src/lib/i18n.ts`; TypeScript señala cada texto que falta                                         |
| Reordenar la landing                                         | `src/routes/{-$locale}/index.tsx`                                                                                         |
| Cambiar las preguntas o las reglas del Diagnóstico           | `src/lib/diagnosis-engine.ts` (y su spec en `specs/001-diagnostico-captacion/`)                                           |
| Cambiar colores, tipografía o curvas                         | `src/styles.css` (`@theme`)                                                                                               |
| Cambiar meta/SEO global o schema.org                         | `src/routes/__root.tsx`                                                                                                   |
| Permitir un dominio externo en la CSP                        | Hoy no aplica al HTML (ver §7); pendiente de mover las cabeceras de seguridad al Worker                                   |
| Cambiar la caché de un estático                              | `public/_headers`                                                                                                         |
| Registrar una página nueva en el buscador                    | `public/sitemap.xml`                                                                                                      |
