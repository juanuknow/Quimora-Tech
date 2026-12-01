import { SplitMask } from "./SplitMask";
import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Check,
  ExternalLink,
  MessageCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import { useInView, useTilt } from "../lib/hooks";
import { FOCUS_RING, trackEvent, whatsappHref } from "../lib/site";
import { useLocale, type Locale, type Localized } from "../lib/i18n";
import { NewTabHint } from "./NewTabHint";
import { BrowserChrome } from "./BrowserChrome";
import { DesktopAppChrome } from "./DesktopAppChrome";
import { ShowcaseGallery, type GalleryView } from "./ShowcaseGallery";

/* ============================ Data ============================ */

interface ProjectFact {
  value: string;
  label: string;
}

/** Datos del proyecto que no dependen del idioma. */
interface ProjectBase {
  name: string;
  /** Live site URL. Only rendered as "Ver en vivo" if the site is deployed. */
  liveUrl?: string;
  /** Long, full-page screenshot that scrolls inside the device frame. */
  fullImage: string;
  /** Shown if `fullImage` is missing, so the frame never looks broken. */
  fallbackImage: string;
  technologies: string[];
  kind?: "website" | "desktop";
}

/** Textos del proyecto en un idioma. */
interface ProjectCopy {
  category: string;
  /** Dirección del navegador o, en escritorio, título de la ventana. */
  domain: string;
  description: string;
  /** Cifras verificables del proyecto (no métricas de resultados). */
  facts: ProjectFact[];
  /** Real capabilities of the site (no invented metrics). */
  highlights: string[];
}

type FeaturedProject = ProjectBase & ProjectCopy;

type ViewBase<V extends string> = Pick<GalleryView, "image" | "device"> & { id: V };
type ViewCopy = Pick<GalleryView, "label" | "title" | "caption" | "alt">;

interface CaseCopy<V extends string> {
  project: ProjectCopy;
  galleryHeading: string;
  galleryIntro: string;
  views: Record<V, ViewCopy>;
}

interface ShowcaseCase {
  project: FeaturedProject;
  views: readonly GalleryView[];
  galleryHeading: string;
  galleryIntro: string;
}

type DiosasView = "inicio" | "menu" | "producto" | "carrito" | "ubicacion" | "movil";
type EntreHilosView = "inicio" | "pedidos" | "detalle" | "caja";

// Proyecto real construido por Quimora Tech. Sin métricas de resultados
// inventadas: se muestra el sitio de verdad y lo que hace. Las cifras de
// `facts` son conteos reales del catálogo y de las funciones del sitio.
// Publicada en Netlify. Si la tienda pasa a su dominio propio (diosascali.com),
// actualizar `domain` (en ambos idiomas) y `liveUrl` juntos.
const DIOSAS: ProjectBase = {
  name: "Diosa's Make up",
  liveUrl: "https://diosamakeup.netlify.app",
  fullImage: "/images/diosas-full.webp",
  fallbackImage: "/images/diosas-cosmeticos.webp",
  technologies: ["React", "Vite", "Tailwind CSS", "Supabase", "Netlify"],
};

// La versión 0.5.6 está en pruebas en el local. Las capturas provienen de la
// versión 0.5.4 en modo demo; no muestran información de la operación real.
const ENTRE_HILOS: ProjectBase = {
  name: "Entre Hilos",
  kind: "desktop",
  fullImage: "/images/entre-hilos-inicio.webp",
  fallbackImage: "/images/entre-hilos-pedidos.webp",
  technologies: ["Electron", "React", "TypeScript", "SQLite"],
};

// Capturas reales del mismo proyecto (public/images/). Cada una explica una
// parte del sitio; solo se describen funciones que existen.
const DIOSAS_VIEWS: readonly ViewBase<DiosasView>[] = [
  { id: "inicio", image: "/images/diosas-hero.webp", device: "browser" },
  { id: "menu", image: "/images/diosas-menu.webp", device: "browser" },
  { id: "producto", image: "/images/diosas-producto.webp", device: "browser" },
  { id: "carrito", image: "/images/diosas-carrito.webp", device: "browser" },
  { id: "ubicacion", image: "/images/diosas-ubicacion.webp", device: "browser" },
  { id: "movil", image: "/images/diosas-movil.webp", device: "phone" },
];

const ENTRE_HILOS_VIEWS: readonly ViewBase<EntreHilosView>[] = [
  { id: "inicio", image: "/images/entre-hilos-inicio.webp", device: "browser" },
  { id: "pedidos", image: "/images/entre-hilos-pedidos.webp", device: "browser" },
  { id: "detalle", image: "/images/entre-hilos-detalle.webp", device: "browser" },
  { id: "caja", image: "/images/entre-hilos-caja.webp", device: "browser" },
];

interface CasesCopy {
  diosas: CaseCopy<DiosasView>;
  entreHilos: CaseCopy<EntreHilosView>;
}

const CASE_COPY: Localized<CasesCopy> = {
  es: {
    diosas: {
      project: {
        category: "Tienda online · Cosméticos",
        domain: "diosamakeup.netlify.app",
        description:
          "Tienda online de maquillaje y cuidado capilar: catálogo con menú por categorías y marcas, buscador, favoritos, carrito con pedido por WhatsApp, compra al por mayor y reseñas moderadas. La dueña administra precios, stock, fotos y reseñas desde su propio panel.",
        facts: [
          { value: "+850", label: "productos en el catálogo" },
          { value: "5", label: "grupos de categorías, con subcategorías y tipos" },
          { value: "2", label: "modos de compra: al detal y al por mayor" },
        ],
        highlights: [
          "Catálogo por categorías y marcas",
          "Buscador de productos",
          "Carrito de compras",
          "Pedido por WhatsApp",
          "Compra al por mayor",
          "Lista de favoritos",
          "Reseñas de clientas",
          "Panel de administración propio",
          "Mapa y horarios de la tienda",
          "Envíos a toda Colombia",
        ],
      },
      galleryHeading: "Recorre el sitio por dentro",
      galleryIntro: "Capturas reales de la tienda, de la portada al pedido por WhatsApp.",
      views: {
        inicio: {
          label: "Inicio",
          title: "Una portada que invita a comprar",
          caption:
            "Barra de avisos, menú por categorías, buscador y un hero con los productos destacados de la tienda.",
          alt: "Portada de Diosa's Make up con menú de categorías, buscador y productos destacados",
        },
        menu: {
          label: "Menú",
          title: "Menú por categorías, con filtro de marca",
          caption:
            "Cada grupo despliega sus subcategorías y tipos de producto, con un selector de marca para llegar rápido a lo que la clienta busca.",
          alt: "Menú desplegable de Cuidado Capilar con selector de marca y lista de subcategorías",
        },
        producto: {
          label: "Producto",
          title: "Ficha de producto sin salir del catálogo",
          caption:
            "Foto grande, precio, descripción y sugerencias de productos relacionados, todo en una ventana que se abre sobre el catálogo.",
          alt: "Ficha de un polvo suelto con foto, precio, botón de agregar al carrito y productos relacionados",
        },
        carrito: {
          label: "Carrito",
          title: "Carrito y pedido directo a WhatsApp",
          caption:
            "El pedido se arma en el carrito y se envía por WhatsApp. Incluye la opción de compra al por mayor, con sus mínimos validados.",
          alt: "Carrito de compras con dos productos, opción de pedido al por mayor y botón para finalizar por WhatsApp",
        },
        ubicacion: {
          label: "Ubicación",
          title: "Ubicación, horarios y contacto",
          caption:
            "Mapa de la tienda, dirección, horarios de atención y acceso directo a WhatsApp para que las clientas lleguen o escriban.",
          alt: "Sección de ubicación de la tienda con mapa de Google, dirección, horarios y botón de WhatsApp",
        },
        movil: {
          label: "Celular",
          title: "Pensada para el celular",
          caption:
            "El sitio se adapta a pantallas pequeñas: menú, catálogo, carrito y pedido funcionan igual desde el teléfono.",
          alt: "Vista de Diosa's Make up en un celular, con menú, hero y productos",
        },
      },
    },
    entreHilos: {
      project: {
        category: "Aplicación de escritorio · En pruebas en el local",
        domain: "Entre Hilos · Gestión del local",
        description:
          "Desarrollamos una aplicación Windows para organizar la recepción de prendas, los pedidos, el trabajo de taller, los abonos y la caja de un local. Funciona sin internet y genera comprobantes internos. Ya está en pruebas con el personal del local; el despliegue definitivo está previsto después de esta etapa.",
        facts: [],
        highlights: [
          "Pedidos identificados por prenda",
          "Seguimiento del trabajo de taller",
          "Abonos y saldos por pedido",
          "Caja con cierre diario",
          "Historial de cambios",
          "Respaldos locales",
        ],
      },
      galleryHeading: "Conoce la aplicación por dentro",
      galleryIntro:
        "Pantallas reales de la versión de demostración. Los clientes y pedidos que aparecen son ficticios.",
      views: {
        inicio: {
          label: "Inicio",
          title: "Las tareas del local, a la vista",
          caption:
            "Accesos directos para recibir prendas, buscar pedidos, revisar el taller y registrar abonos. Captura del modo demostración con datos ficticios.",
          alt: "Inicio de Entre Hilos en modo demostración con accesos a recepción, pedidos y taller",
        },
        pedidos: {
          label: "Pedidos",
          title: "Buscar un pedido sin recorrer papeles",
          caption:
            "Búsqueda por cliente, número o código, y filtros para entregas, atrasos, saldos y borradores.",
          alt: "Pantalla de pedidos con búsqueda por código y filtros de estado",
        },
        detalle: {
          label: "Detalle",
          title: "Trabajo, entrega y dinero por separado",
          caption:
            "Cada pedido muestra el estado de sus prendas, los pagos y las acciones disponibles sin confundir una etapa con otra.",
          alt: "Detalle de un pedido ficticio con acciones de pago, taller y entrega",
        },
        caja: {
          label: "Caja",
          title: "El efectivo del día, explicado",
          caption:
            "La vista distingue efectivo inicial, cobros, egresos y el importe esperado en caja.",
          alt: "Caja de demostración con desglose de efectivo esperado",
        },
      },
    },
  },
  en: {
    diosas: {
      project: {
        category: "Online store · Cosmetics",
        domain: "diosamakeup.netlify.app",
        description:
          "Online store for makeup and hair care: a catalog with a menu by category and brand, search, favorites, a cart that sends the order through WhatsApp, wholesale purchasing and moderated reviews. The owner manages prices, stock, photos and reviews from her own admin panel.",
        facts: [
          { value: "+850", label: "products in the catalog" },
          { value: "5", label: "category groups, with subcategories and types" },
          { value: "2", label: "ways to buy: retail and wholesale" },
        ],
        highlights: [
          "Catalog by category and brand",
          "Product search",
          "Shopping cart",
          "WhatsApp ordering",
          "Wholesale purchasing",
          "Favorites list",
          "Customer reviews",
          "Custom admin panel",
          "Store map and hours",
          "Shipping across Colombia",
        ],
      },
      galleryHeading: "Take a look inside the site",
      galleryIntro: "Real screenshots of the store, from the home page to the WhatsApp order.",
      views: {
        inicio: {
          label: "Home",
          title: "A home page that invites shoppers to buy",
          caption:
            "Announcement bar, category menu, search and a hero with the store's featured products.",
          alt: "Diosa's Make up home page with category menu, search and featured products",
        },
        menu: {
          label: "Menu",
          title: "Category menu with a brand filter",
          caption:
            "Each group expands into its subcategories and product types, with a brand selector so shoppers quickly reach what they're looking for.",
          alt: "Hair Care dropdown menu with brand selector and list of subcategories",
        },
        producto: {
          label: "Product",
          title: "Product details without leaving the catalog",
          caption:
            "Large photo, price, description and related product suggestions, all in a window that opens over the catalog.",
          alt: "Product page for a loose powder with photo, price, add-to-cart button and related products",
        },
        carrito: {
          label: "Cart",
          title: "Cart and order sent straight to WhatsApp",
          caption:
            "The order is built in the cart and sent through WhatsApp. It includes a wholesale option, with its minimums validated.",
          alt: "Shopping cart with two products, a wholesale order option and a button to check out on WhatsApp",
        },
        ubicacion: {
          label: "Location",
          title: "Location, hours and contact",
          caption:
            "Store map, address, opening hours and a direct WhatsApp link so customers can visit or message.",
          alt: "Store location section with a Google map, address, hours and WhatsApp button",
        },
        movil: {
          label: "Mobile",
          title: "Designed for mobile",
          caption:
            "The site adapts to small screens: menu, catalog, cart and ordering work the same on a phone.",
          alt: "Diosa's Make up on a phone, with menu, hero and products",
        },
      },
    },
    entreHilos: {
      project: {
        category: "Desktop app · In testing at the shop",
        domain: "Entre Hilos · Shop management",
        description:
          "We built a Windows app to organize a shop's garment intake, orders, workshop jobs, deposits and cash register. It works offline and generates internal receipts. It's already being tested by the shop's staff; the final rollout is planned after this stage.",
        facts: [],
        highlights: [
          "Orders tracked per garment",
          "Workshop job tracking",
          "Deposits and balances per order",
          "Cash register with daily close",
          "Change history",
          "Local backups",
        ],
      },
      galleryHeading: "Take a look inside the app",
      galleryIntro:
        "Real screens from the demo version. The customers and orders shown are fictional.",
      views: {
        inicio: {
          label: "Home",
          title: "The shop's tasks, at a glance",
          caption:
            "Shortcuts to receive garments, find orders, check the workshop and record deposits. Screenshot of demo mode with fictional data.",
          alt: "Entre Hilos home screen in demo mode with shortcuts to intake, orders and workshop",
        },
        pedidos: {
          label: "Orders",
          title: "Find an order without digging through paper",
          caption:
            "Search by customer, number or code, plus filters for deliveries, delays, balances and drafts.",
          alt: "Orders screen with code search and status filters",
        },
        detalle: {
          label: "Details",
          title: "Work, delivery and money kept separate",
          caption:
            "Each order shows the status of its garments, the payments and the available actions without mixing up one stage with another.",
          alt: "Details of a fictional order with payment, workshop and delivery actions",
        },
        caja: {
          label: "Cash",
          title: "The day's cash, explained",
          caption:
            "The view separates opening cash, payments received, expenses and the amount expected in the register.",
          alt: "Demo cash register with a breakdown of expected cash",
        },
      },
    },
  },
};

function buildCase<V extends string>(
  base: ProjectBase,
  views: readonly ViewBase<V>[],
  copy: CaseCopy<V>,
): ShowcaseCase {
  return {
    project: { ...base, ...copy.project },
    views: views.map((view) => ({ ...view, ...copy.views[view.id] })),
    galleryHeading: copy.galleryHeading,
    galleryIntro: copy.galleryIntro,
  };
}

function buildCases(locale: Locale): readonly ShowcaseCase[] {
  const copy = CASE_COPY[locale];
  return [
    buildCase(DIOSAS, DIOSAS_VIEWS, copy.diosas),
    buildCase(ENTRE_HILOS, ENTRE_HILOS_VIEWS, copy.entreHilos),
  ];
}

/** Casos ya combinados por idioma; se construyen una vez al cargar el módulo. */
const CASES: Localized<readonly ShowcaseCase[]> = { es: buildCases("es"), en: buildCases("en") };

const es = {
  screenshotAlt: (name: string, desktop: boolean) =>
    `Captura ${desktop ? "de la aplicación" : "del sitio"} ${name}`,
  hintTouch: "La captura se desplaza sola para que la explores",
  hintPointer: "Pasa el cursor para recorrer el sitio",
  eyebrow: "Proyectos reales, por dentro",
  title: "No te contamos que sabemos hacerlo. Te lo mostramos.",
  intro:
    "Explora una tienda online que aún no se ha publicado y una aplicación de escritorio en pruebas en el local, con capturas reales de lo que construimos.",
  projectNav: "Navegar entre proyectos",
  previousProject: (name: string) => `Ver proyecto anterior: ${name}`,
  nextProject: (name: string) => `Ver proyecto siguiente: ${name}`,
  liveCta: "Ver en vivo",
  quoteCta: "Solicitar cotización",
  likeThisCta: "Quiero un proyecto así",
  whatsappMessage: (name: string) =>
    `Hola, vi el proyecto "${name}" en su portafolio y quiero algo así para mi negocio.`,
  nextTitle: "¿Y si el próximo proyecto fuera el tuyo?",
  nextBody: "Cuéntanos tu idea y la convertimos en una solución a medida.",
  nextCta: "Empezar mi proyecto",
};

const COPY: Localized<typeof es> = {
  es,
  en: {
    screenshotAlt: (name, desktop) => `Screenshot of the ${name} ${desktop ? "app" : "website"}`,
    hintTouch: "The screenshot scrolls on its own so you can explore it",
    hintPointer: "Hover to scroll through the site",
    eyebrow: "Real projects, from the inside",
    title: "We don't tell you we can do it. We show you.",
    intro:
      "Explore an online store that hasn't been published yet and a desktop app being tested at the shop, with real screenshots of what we build.",
    projectNav: "Browse projects",
    previousProject: (name) => `View previous project: ${name}`,
    nextProject: (name) => `View next project: ${name}`,
    liveCta: "View live",
    quoteCta: "Request a quote",
    likeThisCta: "I want a project like this",
    whatsappMessage: (name) =>
      `Hi, I saw the "${name}" project in your portfolio and I'd like something like it for my business.`,
    nextTitle: "What if the next project were yours?",
    nextBody: "Tell us your idea and we'll turn it into a custom solution.",
    nextCta: "Start my project",
  },
};

/* ============================ Live device ============================ */

/** The real full-page screenshot, scrolling inside browser chrome. */
function LiveScreenshot({ project }: { project: FeaturedProject }) {
  const t = COPY[useLocale()];
  return (
    <div className="flex h-full w-full flex-col bg-white">
      {project.kind === "desktop" ? (
        <DesktopAppChrome title={project.domain} />
      ) : (
        <BrowserChrome domain={project.domain} />
      )}
      {/* Scrolling screenshot */}
      <div className="relative flex-1 overflow-hidden">
        {/* La key evita ver la captura del caso anterior mientras carga la nueva. */}
        <img
          key={project.name}
          src={project.fullImage}
          onError={(e) => {
            // `getAttribute` conserva la ruta relativa; `src` la devuelve absoluta y la
            // comparación nunca coincidiría, lo que reintentaría la carga sin fin.
            const image = e.currentTarget;
            if (image.getAttribute("src") !== project.fallbackImage) {
              image.src = project.fallbackImage;
            }
          }}
          alt={t.screenshotAlt(project.name, project.kind === "desktop")}
          loading="lazy"
          className={
            project.kind === "desktop"
              ? "absolute inset-0 h-full w-full object-contain object-top"
              : "live-scroll absolute inset-x-0 top-0 w-full"
          }
        />
      </div>
    </div>
  );
}

function LaptopDevice({ project }: { project: FeaturedProject }) {
  const t = COPY[useLocale()];
  const tiltRef = useTilt<HTMLDivElement>({ max: 6, perspective: 1200, glare: true });

  return (
    <div className="group [perspective:1200px]">
      <div ref={tiltRef} className="device-3d relative">
        {/* Discreet glow */}
        <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[32px] bg-brand/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
        <div className="w-full">
          <div className="relative rounded-[10px] bg-zinc-900 p-[2.2%] shadow-2xl shadow-black/25 ring-1 ring-white/10">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[5px] bg-white">
              <LiveScreenshot project={project} />
              <div className="device-glare pointer-events-none absolute inset-0 z-10" />
            </div>
          </div>
          {/* Hinge / base */}
          <div className="relative left-1/2 h-[2.5%] min-h-[8px] w-[112%] -translate-x-1/2 rounded-b-[8px] bg-linear-to-b from-zinc-300 to-zinc-400 shadow-md">
            <div className="absolute left-1/2 top-0 h-[45%] w-[13%] -translate-x-1/2 rounded-b-[4px] bg-zinc-400/80" />
          </div>
        </div>
      </div>
      {/* Contact shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto -mt-1 h-5 w-[62%] rounded-[50%] bg-black/25 blur-xl transition-all duration-500 group-hover:w-[72%] group-hover:bg-black/30 motion-reduce:transition-none"
      />
      {project.kind !== "desktop" && (
        <>
          <p className="mt-6 text-center text-xs text-muted-foreground md:hidden">{t.hintTouch}</p>
          <p className="mt-6 hidden text-center text-xs text-muted-foreground md:block">
            {t.hintPointer}
          </p>
        </>
      )}
    </div>
  );
}

/* ============================ Section ============================ */

export function Showcase3D() {
  const locale = useLocale();
  const t = COPY[locale];
  const cases = CASES[locale];
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  const [caseIndex, setCaseIndex] = useState(0);
  const currentCase = cases[caseIndex];
  const project = currentCase.project;
  const previousIndex = (caseIndex - 1 + cases.length) % cases.length;
  const nextIndex = (caseIndex + 1) % cases.length;
  const waHref = whatsappHref(t.whatsappMessage(project.name));

  return (
    <section id="showcase" className="relative overflow-hidden border-t border-hairline">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-background via-brand-soft/40 to-background" />
      <div className="pointer-events-none absolute -left-32 top-32 -z-10 h-96 w-96 rounded-full bg-brand/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-32 -z-10 h-96 w-96 rounded-full bg-brand/[0.06] blur-3xl" />

      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-background px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-brand">
            <Sparkles size={14} />
            {t.eyebrow}
          </span>
          <SplitMask
            text={t.title}
            className="mt-6 font-display text-3xl font-semibold leading-[1.15] tracking-tight text-brand md:text-display"
          />
          <p className="mt-4 text-base leading-[1.6] text-foreground/80 md:text-body">{t.intro}</p>
          <div
            className="mt-8 flex items-center justify-center gap-4"
            role="group"
            aria-label={t.projectNav}
          >
            <button
              type="button"
              onClick={() => setCaseIndex(previousIndex)}
              aria-label={t.previousProject(cases[previousIndex].project.name)}
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-hairline bg-background text-brand transition-colors duration-200 hover:bg-brand-soft active:scale-[0.98] motion-reduce:transition-none ${FOCUS_RING}`}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <p
              className="min-w-0 text-sm font-semibold text-brand"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="text-muted-foreground">
                {caseIndex + 1} / {cases.length}
              </span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              {project.name}
            </p>
            <button
              type="button"
              onClick={() => setCaseIndex(nextIndex)}
              aria-label={t.nextProject(cases[nextIndex].project.name)}
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-hairline bg-background text-brand transition-colors duration-200 hover:bg-brand-soft active:scale-[0.98] motion-reduce:transition-none ${FOCUS_RING}`}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Featured project */}
        <div
          ref={ref}
          className={`mt-16 grid items-center gap-10 transition-all duration-700 ease-out lg:grid-cols-2 lg:gap-16 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <LaptopDevice project={project} />

          <div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 font-display text-xs font-semibold text-brand">
              {project.category}
            </span>
            <SplitMask
              key={project.name}
              as="h3"
              text={project.name}
              className="mt-4 font-display text-2xl font-semibold text-brand md:text-3xl"
            />
            <p className="mt-3 text-ui leading-[1.6] text-foreground/80 md:text-base">
              {project.description}
            </p>

            {project.facts.length > 0 && (
              <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-hairline py-5">
                {project.facts.map((fact) => (
                  // dt/dd van en orden de lectura (etiqueta → valor); flex-col-reverse deja el número arriba.
                  <div key={fact.label} className="flex flex-col-reverse justify-end gap-2">
                    <dt className="text-caption leading-[1.4] text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="font-display text-display-sm font-semibold leading-none text-brand">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-ui text-foreground">
                  <Check size={16} className="shrink-0 text-success" />
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-hairline bg-background px-3 py-1.5 font-display text-xs font-medium text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-md border-2 border-brand px-6 font-display text-sm font-semibold text-brand transition duration-200 hover:bg-brand-soft active:scale-[0.98] ${FOCUS_RING}`}
                >
                  <ExternalLink size={17} />
                  {t.liveCta}
                  <NewTabHint />
                </a>
              )}
              <a
                href={project.kind === "desktop" ? "#contacto" : waHref}
                target={project.kind === "desktop" ? undefined : "_blank"}
                rel={project.kind === "desktop" ? undefined : "noopener noreferrer"}
                onClick={
                  project.kind === "desktop"
                    ? undefined
                    : () => trackEvent("contact", { method: "whatsapp", location: "showcase" })
                }
                className={`inline-flex h-12 items-center justify-center gap-2 rounded-md bg-cta px-6 font-display text-sm font-semibold text-white transition duration-200 hover:bg-cta-hover active:scale-[0.98] ${FOCUS_RING}`}
              >
                {project.kind !== "desktop" && <MessageCircle size={17} />}
                {project.kind === "desktop" ? t.quoteCta : t.likeThisCta}
                {project.kind !== "desktop" && <NewTabHint />}
              </a>
            </div>
          </div>
        </div>

        <ShowcaseGallery
          key={project.name}
          domain={project.domain}
          kind={project.kind}
          idPrefix={project.kind === "desktop" ? "entre-hilos" : "showcase"}
          heading={currentCase.galleryHeading}
          intro={currentCase.galleryIntro}
          views={currentCase.views}
        />

        {/* Next project invitation */}
        <NextProjectCard />
      </div>
    </section>
  );
}

/** Honest, converting placeholder that fills the space and invites the visitor. */
function NextProjectCard() {
  const t = COPY[useLocale()];
  return (
    <a
      href="#contacto"
      className={`group mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border-2 border-dashed border-hairline bg-background/60 p-8 text-center transition-colors hover:border-brand/50 hover:bg-brand-soft/40 sm:flex-row sm:text-left ${FOCUS_RING}`}
    >
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-transform duration-200 group-hover:scale-110">
          <Plus size={24} />
        </span>
        <div>
          <p className="font-display text-lg font-semibold text-brand">{t.nextTitle}</p>
          <p className="mt-1 text-sm text-foreground/70">{t.nextBody}</p>
        </div>
      </div>
      <span className="inline-flex shrink-0 items-center gap-1.5 font-display text-sm font-semibold text-brand">
        {t.nextCta}
        <ArrowRight
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </a>
  );
}
