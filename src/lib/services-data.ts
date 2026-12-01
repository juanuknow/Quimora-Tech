import {
  Globe,
  MousePointerClick,
  ShoppingCart,
  ClipboardList,
  LayoutDashboard,
  Layers,
  CalendarCheck,
  Workflow,
  Plug,
  Users,
  BrainCircuit,
  Server,
  Boxes,
  Receipt,
  type LucideIcon,
} from "lucide-react";
import type { Locale, Localized } from "./i18n";

/** Grupos del catálogo de la home. Un servicio pertenece a exactamente uno. */
export type ServiceCategoryId = "web-ventas" | "gestion" | "a-medida";

export interface ServiceCategory {
  id: ServiceCategoryId;
  /** Etiqueta corta de la pestaña. */
  label: string;
  /** Una línea que dice para qué sirve el grupo; se muestra sobre sus tarjetas. */
  description: string;
}

/** Orden de las pestañas; la primera es la que se ve al cargar. */
const CATEGORY_ORDER: readonly ServiceCategoryId[] = ["web-ventas", "gestion", "a-medida"];

const CATEGORY_COPY: Localized<Record<ServiceCategoryId, Omit<ServiceCategory, "id">>> = {
  es: {
    "web-ventas": {
      label: "Web y ventas",
      description: "Que te encuentren, te escriban y te compren a cualquier hora.",
    },
    gestion: {
      label: "Gestión",
      description: "Ordena tu operación: inventario, ventas, caja y clientes en un solo lugar.",
    },
    "a-medida": {
      label: "A medida",
      description:
        "Tecnología hecha para tu negocio: automatización, integraciones y software propio.",
    },
  },
  en: {
    "web-ventas": {
      label: "Web & sales",
      description: "Get found, get messages and get orders at any hour.",
    },
    gestion: {
      label: "Operations",
      description: "Organize your business: inventory, sales, cash and customers in one place.",
    },
    "a-medida": {
      label: "Custom",
      description:
        "Technology built for your business: automation, integrations and your own software.",
    },
  },
};

/**
 * Identificador estable de cada servicio. Lo usan el motor del diagnóstico
 * (`diagnosis-engine.ts`) y cualquier referencia que no deba romperse si cambia
 * un título o si el servicio aún no tiene `slug`.
 */
export type ServiceId =
  | "sitios-corporativos"
  | "landing-pages"
  | "tiendas-online"
  | "sistemas-administrativos"
  | "paneles-gestion"
  | "inventario"
  | "ventas-caja"
  | "plataformas-personalizadas"
  | "reservas-citas"
  | "automatizacion"
  | "integraciones-api"
  | "portales-clientes"
  | "inteligencia-artificial"
  | "aplicaciones-escalables";

/** Datos del servicio que no dependen del idioma. */
interface ServiceBase {
  /** Identificador estable (ver `ServiceId`). */
  id: ServiceId;
  /** Segmento de `/servicios/[slug]`; igual en ambos idiomas. */
  slug?: string;
  icon: LucideIcon;
  /** Grupo del catálogo al que pertenece. */
  category: ServiceCategoryId;
}

/** Textos del servicio en un idioma. */
interface ServiceCopy {
  title: string;
  /** Beneficio para el cliente, no la funcionalidad técnica — texto corto de la tarjeta. */
  body: string;
  /** Título de la pestaña de `/servicios/[slug]` (solo servicios con página). */
  metaTitle?: string;
  /**
   * Meta description propia para `/servicios/[slug]`, más orientada a
   * búsqueda que `body` (pensado para la tarjeta). Si falta, se usa `body`.
   */
  metaDescription?: string;
  /** Texto largo para la página individual; los párrafos se separan con "\n\n". */
  longDescription?: string;
  /** Beneficios puntuales mostrados como lista en la página individual. */
  benefits?: readonly string[];
}

/**
 * Fuente única del catálogo de "Soluciones de software" — usada por la
 * sección `SoftwareSolutions` en la home y por las páginas individuales en
 * `/servicios/[slug]`. Un mismo dato, dos vistas: cambiar un texto aquí
 * actualiza ambas.
 *
 * Solo los servicios con `slug` tienen página propia y aparecen en el
 * dropdown "Servicios" del navbar.
 */
export type Service = ServiceBase & ServiceCopy;

/** Orden del catálogo y datos fijos. Los textos viven en `SERVICE_COPY`. */
const SERVICE_BASE: readonly ServiceBase[] = [
  { id: "sitios-corporativos", icon: Globe, category: "web-ventas", slug: "desarrollo-web" },
  { id: "landing-pages", icon: MousePointerClick, category: "web-ventas", slug: "landing-pages" },
  { id: "tiendas-online", icon: ShoppingCart, category: "web-ventas", slug: "tiendas-online" },
  { id: "sistemas-administrativos", icon: ClipboardList, category: "gestion" },
  { id: "paneles-gestion", icon: LayoutDashboard, category: "gestion" },
  { id: "inventario", icon: Boxes, category: "gestion", slug: "sistemas-de-inventario" },
  { id: "ventas-caja", icon: Receipt, category: "gestion", slug: "sistemas-de-facturacion" },
  { id: "plataformas-personalizadas", icon: Layers, category: "a-medida" },
  { id: "reservas-citas", icon: CalendarCheck, category: "web-ventas" },
  {
    id: "automatizacion",
    icon: Workflow,
    category: "a-medida",
    slug: "automatizacion-de-procesos",
  },
  { id: "integraciones-api", icon: Plug, category: "a-medida" },
  { id: "portales-clientes", icon: Users, category: "gestion" },
  { id: "inteligencia-artificial", icon: BrainCircuit, category: "a-medida" },
  { id: "aplicaciones-escalables", icon: Server, category: "a-medida" },
];

const SERVICE_COPY: Localized<Record<ServiceId, ServiceCopy>> = {
  es: {
    "sitios-corporativos": {
      title: "Sitios web corporativos",
      body: "Presencia profesional que transmite confianza desde el primer clic y explica tu negocio sin que tengas que repetirlo.",
      metaTitle: "Desarrollo Web para Empresas en Cali · Quimora Tech",
      metaDescription:
        "Diseño y desarrollo de sitios web corporativos a medida en Cali: mobile-first, rápidos y optimizados para SEO desde el inicio.",
      longDescription:
        "Tu sitio web corporativo es la primera impresión que tiene un cliente de tu negocio antes de escribirte o llamarte. Diseñamos y desarrollamos sitios institucionales a medida — sin plantillas genéricas — pensados para transmitir profesionalismo desde el primer segundo y responder lo que un cliente se pregunta antes de contactarte: quién sos, qué ofrecés y por qué confiar en vos.\n\nCada sitio incluye diseño responsive mobile-first, optimización de velocidad de carga y buenas prácticas de SEO desde el inicio, para que tu negocio también sea encontrado en Google, no solo visto por quien ya te conoce.\n\nIdeal para empresas medianas, profesionales independientes y negocios que necesitan un canal digital serio para atraer clientes en Cali y el resto de Colombia.",
      benefits: [
        "Diseño a medida, sin plantillas genéricas",
        "Mobile-first y responsive en cualquier dispositivo",
        "Optimización de velocidad de carga desde el inicio",
        "Buenas prácticas de SEO integradas desde el diseño",
        "Enlace directo a WhatsApp para recibir contactos",
        "Entrega de accesos y archivos del proyecto — la web es tuya",
      ],
    },
    "landing-pages": {
      title: "Landing pages",
      body: "Páginas enfocadas en una sola acción: que el visitante te escriba, agende o compre.",
      metaTitle: "Diseño de Landing Pages en Cali · Quimora Tech",
      metaDescription:
        "Landing pages a medida en Cali, enfocadas en un solo objetivo: que el visitante te escriba, agende o compre. Entrega rápida.",
      longDescription:
        "Una landing page es una página enfocada en un solo objetivo — que el visitante te escriba, agende una cita o complete una compra — sin los menús ni distracciones de un sitio institucional completo. Es la opción más rápida de lanzar cuando tenés una campaña, una promoción o un producto puntual que necesita convertir, no solo informar.\n\nDiseñamos cada landing a medida alrededor de un único llamado a la acción, con la velocidad de carga y el diseño mobile-first como prioridad: la mayoría de tu tráfico de campañas va a llegar desde el celular, y cada segundo de carga de más es un visitante que se va antes de ver tu oferta.\n\nEs la solución ideal si estás lanzando algo puntual — un evento, una promoción, un servicio nuevo — y necesitás una página lista en semanas, no meses.",
      benefits: [
        "Un solo objetivo de conversión, sin distracciones",
        "Diseño mobile-first pensado para tráfico de campañas",
        "Optimización de velocidad de carga desde el inicio",
        "Formulario o enlace directo a WhatsApp integrado",
        "Entrega rápida — ideal para lanzamientos puntuales",
      ],
    },
    "tiendas-online": {
      title: "Tiendas online (eCommerce)",
      body: "Vende las 24 horas con catálogo, carrito y pagos en línea, sin depender solo de las redes sociales.",
      metaTitle: "Tiendas Online y Ecommerce en Cali · Quimora Tech",
      metaDescription:
        "Desarrollo de tiendas online en Cali: catálogo, carrito y pagos en línea. Vende 24/7 sin depender solo de redes sociales.",
      longDescription:
        "Creamos catálogos con pedidos por WhatsApp y tiendas con pagos en línea. Son alcances distintos: la propuesta define cómo se confirma el pedido, si incluye pasarela de pago y qué integraciones necesita tu negocio.\n\nDiosa's Make up es un proyecto real y publicado. Su caso muestra catálogo por categorías, buscador, carrito con pedido por WhatsApp y panel de administración. Puedes explorar esas funciones en las capturas de la sección de proyectos.\n\nDiseñamos primero para celular y aplicamos buenas prácticas de SEO técnico para facilitar la indexación de los productos, sin garantizar posiciones en Google. Quimora no cobra comisión sobre tus ventas; las tarifas de pasarelas y otros proveedores se informan por separado.",
      benefits: [
        "Catálogo de productos por categorías",
        "Carrito con pedido por WhatsApp o pagos en línea, según el alcance contratado",
        "Diseño pensado primero para celular",
        "Buenas prácticas de SEO técnico para facilitar la indexación",
        "Sin comisión de Quimora sobre ventas; cargos de terceros por separado",
      ],
    },
    "sistemas-administrativos": {
      title: "Sistemas administrativos",
      body: "Centraliza pedidos, inventario y clientes en un solo lugar y deja atrás las hojas de cálculo sueltas.",
    },
    "paneles-gestion": {
      title: "Paneles de gestión",
      body: "Mira los números de tu negocio en tiempo real y toma decisiones con datos, no con intuición.",
    },
    inventario: {
      title: "Sistemas de inventario",
      body: "Herramientas para controlar productos, existencias, movimientos y operaciones de forma eficiente.",
      metaTitle: "Sistemas de Inventario para Empresas en Cali · Quimora Tech",
      metaDescription:
        "Sistemas de inventario a medida para empresas en Cali: control de existencias y movimientos en tiempo real, sin hojas sueltas.",
      longDescription:
        "Perder de vista cuánto stock tenés realmente — o enterarte de un faltante cuando ya perdiste la venta — es uno de los problemas más comunes en negocios que crecen sin un sistema que los acompañe. Desarrollamos sistemas de inventario a medida para controlar productos, existencias y movimientos en un solo lugar, reemplazando las hojas de cálculo sueltas que nadie actualiza a tiempo.\n\nCada sistema se construye alrededor de cómo trabaja realmente tu negocio — no de un molde genérico — para que el registro de entradas, salidas y stock disponible sea parte natural de tu operación diaria, no una tarea extra al final del día.\n\nIdeal para negocios que manejan múltiples productos, ubicaciones o canales de venta y necesitan saber, en cualquier momento, qué tienen y qué les falta.",
      benefits: [
        "Control de existencias y movimientos en tiempo real",
        "Registro de entradas y salidas sin hojas de cálculo sueltas",
        "A la medida de cómo opera tu negocio, no un molde genérico",
        "Acceso desde cualquier dispositivo con conexión a internet",
      ],
    },
    "ventas-caja": {
      title: "Control de ventas, caja y cotizaciones",
      body: "Registra tus ventas, ordena la caja y genera cotizaciones y comprobantes internos desde un solo sistema.",
      metaTitle: "Control de Ventas, Caja y Cotizaciones en Cali · Quimora Tech",
      metaDescription:
        "Control de ventas, caja y cotizaciones a medida para empresas en Cali: registra ventas y comprobantes internos en un solo lugar.",
      longDescription:
        "Llevar las ventas, la caja y las cotizaciones en hojas de cálculo o plantillas sueltas es lento y deja espacio para errores que después cuestan tiempo en contabilidad. Desarrollamos sistemas a medida para digitalizar ese proceso: registrar ventas, generar cotizaciones y comprobantes o facturas internas, y consultar todo desde un solo sistema, sin rehacer plantillas cada mes.\n\nCada sistema se adapta a cómo vende realmente tu negocio — productos, servicios o ambos — y queda listo para crecer junto con tu operación.\n\nEl sistema se enfoca en registrar, organizar y consultar tus ventas y comprobantes internos — no incluye integración con la facturación electrónica de la DIAN. Si tu negocio la necesita, contanoslo antes de arrancar para confirmar si aplica a tu proyecto.",
      benefits: [
        "Ventas, caja y cotizaciones desde un solo sistema",
        "A la medida de cómo vende tu negocio hoy",
        "Reduce el trabajo manual y el margen de error",
        "Pensado para crecer junto con tu operación",
      ],
    },
    "plataformas-personalizadas": {
      title: "Plataformas web personalizadas",
      body: "Software hecho a la medida de tu operación, no un molde genérico al que tengas que adaptarte.",
    },
    "reservas-citas": {
      title: "Reservas y citas",
      body: "Tus clientes agendan solos a cualquier hora: menos llamadas, menos cruces de horario.",
    },
    automatizacion: {
      title: "Automatización de procesos",
      body: "Las tareas repetitivas se hacen solas: menos errores manuales y más horas libres para vender.",
      metaTitle: "Automatización de Procesos en Cali · Quimora Tech",
      metaDescription:
        "Automatización de procesos e integraciones de sistemas para empresas en Cali: menos tareas manuales, más tiempo para vender.",
      longDescription:
        "Cada tarea repetitiva que hacés manualmente — copiar datos de un lado a otro, responder el mismo mensaje, actualizar una hoja de cálculo — es tiempo que no estás usando para vender. Automatizamos esos procesos y conectamos las herramientas que ya usás — pagos, WhatsApp, envíos o el sistema que ya tenés — para que la información fluya sola entre ellas, sin que alguien tenga que hacerlo a mano.\n\nNo vendemos automatización genérica: primero entendemos cómo trabaja tu negocio hoy, identificamos qué se repite y qué se puede conectar, y construimos la solución sobre eso.\n\nIdeal para negocios que ya tienen varias herramientas funcionando por separado y quieren que trabajen juntas, sin duplicar el trabajo humano.",
      benefits: [
        "Automatización de tareas repetitivas y manuales",
        "Integración con las herramientas que ya usás (pagos, WhatsApp, envíos, tu sistema actual)",
        "Menos errores manuales, más tiempo para vender",
        "Solución construida sobre cómo trabaja tu negocio hoy, no un molde genérico",
      ],
    },
    "integraciones-api": {
      title: "Integraciones con APIs",
      body: "Conectamos tu web con pagos, envíos, WhatsApp o el sistema que ya usas a diario.",
    },
    "portales-clientes": {
      title: "Portales para clientes",
      body: "Un espacio privado donde cada cliente consulta su información sin escribirte por cada dato.",
    },
    "inteligencia-artificial": {
      title: "Soluciones con inteligencia artificial",
      body: "Asistentes, búsqueda inteligente y clasificación automática que responden por ti.",
    },
    "aplicaciones-escalables": {
      title: "Aplicaciones web escalables",
      body: "Arquitectura preparada para crecer: más usuarios y más datos sin tener que rehacer todo.",
    },
  },
  en: {
    "sitios-corporativos": {
      title: "Business websites",
      body: "A professional presence that builds trust from the first click and explains your business so you don't have to repeat it.",
      metaTitle: "Business Website Development in Cali, Colombia · Quimora Tech",
      metaDescription:
        "Custom business website design and development from Cali, Colombia: mobile-first, fast and SEO-ready from day one.",
      longDescription:
        "Your business website is the first impression a customer gets before they message or call you. We design and build custom company websites — no generic templates — made to look professional from the very first second and to answer what customers ask themselves before reaching out: who you are, what you offer and why they should trust you.\n\nEvery site includes responsive, mobile-first design, load-speed optimization and SEO best practices from the start, so your business can also be found on Google, not only seen by people who already know you.\n\nIdeal for mid-sized companies, independent professionals and businesses that need a serious digital channel to attract customers in Cali, across Colombia and beyond.",
      benefits: [
        "Custom design, no generic templates",
        "Mobile-first and responsive on every device",
        "Load-speed optimization from the start",
        "SEO best practices built into the design",
        "Direct WhatsApp link to receive inquiries",
        "You get the project's access and files — the website is yours",
      ],
    },
    "landing-pages": {
      title: "Landing pages",
      body: "Pages focused on a single action: getting the visitor to message you, book or buy.",
      metaTitle: "Landing Page Design in Cali, Colombia · Quimora Tech",
      metaDescription:
        "Custom landing pages from Cali, Colombia, focused on one goal: getting visitors to message you, book or buy. Fast delivery.",
      longDescription:
        "A landing page is a page focused on a single goal — getting the visitor to message you, book an appointment or complete a purchase — without the menus and distractions of a full company website. It's the fastest option to launch when you have a campaign, a promotion or a specific product that needs to convert, not just inform.\n\nWe design every landing page around a single call to action, with load speed and mobile-first design as the priority: most of your campaign traffic will arrive from a phone, and every extra second of loading is a visitor who leaves before seeing your offer.\n\nIt's the ideal solution if you're launching something specific — an event, a promotion, a new service — and need a page ready in weeks, not months.",
      benefits: [
        "A single conversion goal, no distractions",
        "Mobile-first design built for campaign traffic",
        "Load-speed optimization from the start",
        "Built-in form or direct WhatsApp link",
        "Fast delivery — ideal for one-off launches",
      ],
    },
    "tiendas-online": {
      title: "Online stores (eCommerce)",
      body: "Sell around the clock with a catalog, cart and online payments, without relying only on social media.",
      metaTitle: "Online Stores and eCommerce in Cali, Colombia · Quimora Tech",
      metaDescription:
        "Online store development from Cali, Colombia: catalog, cart and online payments. Sell 24/7 without relying only on social media.",
      longDescription:
        "We build catalogs with orders through WhatsApp and stores with online payments. They are different scopes: the proposal defines how orders are confirmed, whether a payment gateway is included and which integrations your business needs.\n\nDiosa's Make up is a real, published project. Its case shows a catalog by category, search, a cart that sends the order through WhatsApp and an admin panel. You can explore those features in the screenshots in the projects section.\n\nWe design for mobile first and apply technical SEO best practices to make products easier to index, without guaranteeing rankings on Google. Quimora charges no commission on your sales; payment gateway and other third-party fees are disclosed separately.",
      benefits: [
        "Product catalog organized by category",
        "Cart with WhatsApp ordering or online payments, depending on the contracted scope",
        "Design built for mobile first",
        "Technical SEO best practices to make indexing easier",
        "No Quimora commission on sales; third-party fees billed separately",
      ],
    },
    "sistemas-administrativos": {
      title: "Back-office systems",
      body: "Bring orders, inventory and customers together in one place and leave scattered spreadsheets behind.",
    },
    "paneles-gestion": {
      title: "Management dashboards",
      body: "See your business numbers in real time and make decisions with data, not gut feeling.",
    },
    inventario: {
      title: "Inventory systems",
      body: "Tools to track products, stock levels, movements and operations efficiently.",
      metaTitle: "Inventory Systems for Businesses in Cali, Colombia · Quimora Tech",
      metaDescription:
        "Custom inventory systems for businesses: real-time control of stock and movements, without scattered spreadsheets.",
      longDescription:
        "Losing track of how much stock you really have — or finding out something ran out after you've already lost the sale — is one of the most common problems in businesses that grow without a system to support them. We build custom inventory systems to track products, stock and movements in one place, replacing the scattered spreadsheets nobody updates on time.\n\nEvery system is built around how your business actually works — not a generic mold — so that recording stock in, stock out and availability becomes a natural part of your daily operation, not an extra chore at the end of the day.\n\nIdeal for businesses that handle multiple products, locations or sales channels and need to know, at any moment, what they have and what they're missing.",
      benefits: [
        "Real-time control of stock and movements",
        "Stock-in and stock-out records without scattered spreadsheets",
        "Tailored to how your business operates, not a generic mold",
        "Access from any device with an internet connection",
      ],
    },
    "ventas-caja": {
      title: "Sales, cash and quote management",
      body: "Record your sales, keep your cash register in order and create quotes and internal receipts from a single system.",
      metaTitle: "Sales, Cash and Quote Management in Cali, Colombia · Quimora Tech",
      metaDescription:
        "Custom sales, cash and quote management for businesses: record sales and internal receipts in one place.",
      longDescription:
        "Keeping sales, cash and quotes in spreadsheets or loose templates is slow and leaves room for mistakes that later cost time in accounting. We build custom systems to digitize that process: record sales, create quotes and internal receipts or invoices, and look everything up from a single system, without rebuilding templates every month.\n\nEach system adapts to how your business actually sells — products, services or both — and is ready to grow along with your operation.\n\nThe system focuses on recording, organizing and looking up your sales and internal receipts — it does not include integration with Colombia's DIAN electronic invoicing. If your business needs it, let us know before we start so we can confirm whether it applies to your project.",
      benefits: [
        "Sales, cash and quotes from a single system",
        "Tailored to how your business sells today",
        "Less manual work and fewer errors",
        "Built to grow along with your operation",
      ],
    },
    "plataformas-personalizadas": {
      title: "Custom web platforms",
      body: "Software built around your operation, not a generic mold you have to adapt to.",
    },
    "reservas-citas": {
      title: "Bookings and appointments",
      body: "Your customers book on their own at any hour: fewer calls, fewer double bookings.",
    },
    automatizacion: {
      title: "Process automation",
      body: "Repetitive tasks run on their own: fewer manual errors and more free hours to sell.",
      metaTitle: "Process Automation in Cali, Colombia · Quimora Tech",
      metaDescription:
        "Process automation and system integrations for businesses: fewer manual tasks, more time to sell.",
      longDescription:
        "Every repetitive task you do by hand — copying data from one place to another, answering the same message, updating a spreadsheet — is time you're not spending on selling. We automate those processes and connect the tools you already use — payments, WhatsApp, shipping or your current system — so information flows between them on its own, without someone doing it manually.\n\nWe don't sell generic automation: first we understand how your business works today, identify what repeats and what can be connected, and build the solution on top of that.\n\nIdeal for businesses that already run several tools separately and want them to work together, without duplicating human work.",
      benefits: [
        "Automation of repetitive, manual tasks",
        "Integration with the tools you already use (payments, WhatsApp, shipping, your current system)",
        "Fewer manual errors, more time to sell",
        "A solution built on how your business works today, not a generic mold",
      ],
    },
    "integraciones-api": {
      title: "API integrations",
      body: "We connect your website with payments, shipping, WhatsApp or the system you already use every day.",
    },
    "portales-clientes": {
      title: "Customer portals",
      body: "A private space where each customer checks their information without messaging you for every detail.",
    },
    "inteligencia-artificial": {
      title: "AI-powered solutions",
      body: "Assistants, smart search and automatic classification that answer for you.",
    },
    "aplicaciones-escalables": {
      title: "Scalable web applications",
      body: "Architecture ready to grow: more users and more data without rebuilding everything.",
    },
  },
};

function buildServices(locale: Locale): readonly Service[] {
  return SERVICE_BASE.map((base) => ({ ...base, ...SERVICE_COPY[locale][base.id] }));
}

/** Catálogo ya combinado por idioma; se construye una vez al cargar el módulo. */
const SERVICES: Localized<readonly Service[]> = {
  es: buildServices("es"),
  en: buildServices("en"),
};

const SERVICES_WITH_PAGE: Localized<readonly Service[]> = {
  es: SERVICES.es.filter((s) => s.slug),
  en: SERVICES.en.filter((s) => s.slug),
};

/** Catálogo completo, en el orden de la home. */
export function getServices(locale: Locale): readonly Service[] {
  return SERVICES[locale];
}

/** Solo los servicios con página propia — alimenta el dropdown del navbar. */
export function getServicesWithPage(locale: Locale): readonly Service[] {
  return SERVICES_WITH_PAGE[locale];
}

/** Pestañas del catálogo, en orden. */
export function getServiceCategories(locale: Locale): readonly ServiceCategory[] {
  return CATEGORY_ORDER.map((id) => ({ id, ...CATEGORY_COPY[locale][id] }));
}

export function getServiceBySlug(slug: string, locale: Locale): Service {
  const service = SERVICES[locale].find((s) => s.slug === slug);
  if (!service) {
    throw new Error(`No existe un servicio con slug "${slug}" en services-data.ts`);
  }
  return service;
}

/** Servicio por identificador estable; lanza si no existe (error de programación). */
export function getService(id: ServiceId, locale: Locale): Service {
  const service = SERVICES[locale].find((s) => s.id === id);
  if (!service) {
    throw new Error(`No existe un servicio con id "${id}" en services-data.ts`);
  }
  return service;
}
