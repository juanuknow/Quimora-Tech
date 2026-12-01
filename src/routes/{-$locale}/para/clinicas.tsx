import { createFileRoute } from "@tanstack/react-router";
import { VerticalDetail } from "../../../components/VerticalDetail";
import { routeLocale } from "../../../lib/i18n";
import { pageHead } from "../../../lib/page-head";
import { getVerticalBySlug } from "../../../lib/verticals-data";

const SLUG = "clinicas";

export const Route = createFileRoute("/{-$locale}/para/clinicas")({
  head: ({ params }) => {
    const locale = routeLocale(params);
    const vertical = getVerticalBySlug(SLUG, locale);
    return pageHead({
      path: `/para/${SLUG}`,
      locale,
      title: `${vertical.title} · Quimora Tech`,
      description: vertical.metaDescription,
    });
  },
  component: () => <VerticalDetail slug={SLUG} />,
});
