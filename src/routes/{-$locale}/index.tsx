import { WhyQuimora } from "../../components/WhyQuimora";
import { Guidance } from "../../components/Guidance";
import { createFileRoute } from "@tanstack/react-router";
import { DiagnosisDialog } from "../../components/DiagnosisDialog";
import { ReadingProgress } from "../../components/ReadingProgress";
import { Showcase3D } from "../../components/Showcase3D";
import { SoftwareSolutions } from "../../components/SoftwareSolutions";
import { FloatingDiagnosis } from "../../components/FloatingDiagnosis";
import { FloatingWhatsApp } from "../../components/FloatingWhatsApp";
import { TopBar } from "../../components/TopBar";
import { Nav } from "../../components/Nav";
import { Hero } from "../../components/Hero";
import { Timeline } from "../../components/Timeline";
import { Pricing } from "../../components/Pricing";
import { FAQ } from "../../components/FAQ";
import { Contact } from "../../components/Contact";
import { Footer } from "../../components/Footer";
import { localizedHead, routeLocale, useLocale, type Localized } from "../../lib/i18n";

export const Route = createFileRoute("/{-$locale}/")({
  head: ({ params }) => localizedHead("/", routeLocale(params)),
  component: LandingPage,
});

const SKIP_LINK: Localized<string> = {
  es: "Saltar al contenido principal",
  en: "Skip to main content",
};

function LandingPage() {
  const locale = useLocale();
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded-md focus-visible:bg-brand focus-visible:px-4 focus-visible:py-3 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-primary-foreground"
      >
        {SKIP_LINK[locale]}
      </a>
      <ReadingProgress />
      <TopBar />
      <Nav />
      {/* Recorrido comercial. Las seis secciones enlazadas en el navbar (top,
          showcase, soluciones, nosotros, precios, contacto) DEBEN conservar
          este orden relativo: el scroll-spy de Nav depende de él. */}
      {/* tabIndex -1: destino de foco del enlace "Saltar al contenido" y de las
          ventanas del diagnóstico cuando el elemento anterior ya no existe. */}
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Showcase3D />
        <SoftwareSolutions />
        <WhyQuimora />
        <Timeline />
        <Pricing />
        <Guidance />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingDiagnosis />
      <FloatingWhatsApp />
      {/* Superposición, no sección: la ventana única del diagnóstico (FR-013a). */}
      <DiagnosisDialog />
    </div>
  );
}
