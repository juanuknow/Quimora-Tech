import { SplitMask } from "./SplitMask";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { FOCUS_RING } from "../lib/site";
import { localizePath, useLocale, type Localized } from "../lib/i18n";

const es = {
  home: "Volver al inicio",
  updated: "Última actualización:",
  privacy: "Privacidad",
  terms: "Términos",
};
const COPY: Localized<typeof es> = {
  es,
  en: {
    home: "Back to home",
    updated: "Last updated:",
    privacy: "Privacy",
    terms: "Terms",
  },
};

/**
 * Shared layout for the static legal pages (privacy, terms). Keeps a light,
 * readable prose column with a minimal header and footer, consistent with the
 * landing's design tokens.
 */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  const locale = useLocale();
  const t = COPY[locale];
  const home = localizePath("/", locale);
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <header className="border-b border-hairline">
        <div className="mx-auto flex h-20 max-w-[820px] items-center justify-between px-6">
          <a href={home} className={`flex items-center gap-2.5 rounded-md ${FOCUS_RING}`}>
            <span className="grid h-9 w-9 place-items-center rounded-md bg-brand font-display text-lg font-bold text-primary-foreground">
              Q
            </span>
            <span className="font-display text-body font-semibold tracking-tight">
              Quimora Tech
            </span>
          </a>
          <a
            href={home}
            className={`inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-brand ${FOCUS_RING}`}
          >
            <ArrowLeft size={16} />
            {t.home}
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[820px] px-6 py-16 md:py-20">
        <SplitMask
          as="h1"
          immediate
          text={title}
          className="font-display text-3xl font-bold tracking-tight text-brand md:text-display"
        />
        <p className="mt-3 text-sm text-muted-foreground">
          {t.updated} {updated}
        </p>
        <div className="legal-prose mt-10">{children}</div>
      </main>

      <footer className="border-t border-hairline">
        <div className="mx-auto flex max-w-[820px] flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Quimora Tech · Cali, Colombia</p>
          <div className="flex items-center gap-5">
            <a
              href={localizePath("/privacidad", locale)}
              className={`rounded-sm hover:text-brand ${FOCUS_RING}`}
            >
              {t.privacy}
            </a>
            <a
              href={localizePath("/terminos", locale)}
              className={`rounded-sm hover:text-brand ${FOCUS_RING}`}
            >
              {t.terms}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
