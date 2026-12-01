import { useLocale, type Localized } from "../lib/i18n";

const MESSAGE: Localized<string> = {
  es: "Precios claros desde el inicio · Entrega rápida · Soluciones tecnológicas · Tratamiento de datos privados",
  en: "Clear pricing from the start · Fast delivery · Technology solutions · Private data handling",
};

/* -------------------- Top Bar -------------------- */
export function TopBar() {
  const message = MESSAGE[useLocale()];
  return (
    <div className="w-full border-b border-hairline bg-brand-soft">
      <p className="mx-auto max-w-[1200px] px-6 py-2 text-center text-xs font-medium tracking-wide text-brand md:text-caption">
        <span>{message}</span>
      </p>
    </div>
  );
}
