import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "../../../components/ServiceDetail";
import { routeLocale } from "../../../lib/i18n";
import { pageHead } from "../../../lib/page-head";
import { getServiceBySlug } from "../../../lib/services-data";

const SLUG = "automatizacion-de-procesos";

export const Route = createFileRoute("/{-$locale}/servicios/automatizacion-de-procesos")({
  head: ({ params }) => {
    const locale = routeLocale(params);
    const service = getServiceBySlug(SLUG, locale);
    return pageHead({
      path: `/servicios/${SLUG}`,
      locale,
      title: service.metaTitle ?? `${service.title} · Quimora Tech`,
      description: service.metaDescription ?? service.body,
    });
  },
  component: () => <ServiceDetail slug={SLUG} />,
});
