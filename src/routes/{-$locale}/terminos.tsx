import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "../../components/LegalPage";
import { CONTACT_EMAIL } from "../../lib/site";
import { localizePath, routeLocale, useLocale, type Localized } from "../../lib/i18n";
import { pageHead } from "../../lib/page-head";

const PATH = "/terminos";

const META: Localized<{ title: string; description: string; heading: string; updated: string }> = {
  es: {
    title: "Términos y Condiciones · Quimora Tech",
    description:
      "Términos y condiciones de uso del sitio web y de los servicios de diseño y desarrollo web de Quimora Tech.",
    heading: "Términos y Condiciones",
    updated: "17 de julio de 2026",
  },
  en: {
    title: "Terms and Conditions · Quimora Tech",
    description:
      "Terms and conditions for using Quimora Tech's website and its web design and development services.",
    heading: "Terms and Conditions",
    updated: "July 17, 2026",
  },
};

export const Route = createFileRoute("/{-$locale}/terminos")({
  head: ({ params }) => {
    const locale = routeLocale(params);
    const { title, description } = META[locale];
    return pageHead({ path: PATH, locale, title, description });
  },
  component: TermsPage,
});

function TermsPage() {
  const locale = useLocale();
  const { heading, updated } = META[locale];
  return (
    <LegalPage title={heading} updated={updated}>
      {locale === "en" ? <TermsBodyEn /> : <TermsBodyEs />}
    </LegalPage>
  );
}

/** Texto vigente de los términos. Es la versión que prevalece. */
function TermsBodyEs() {
  return (
    <>
      <p>
        Estos Términos y Condiciones regulan el uso del sitio web de <strong>Quimora Tech</strong> y
        el marco general de los servicios de diseño y desarrollo web que ofrecemos. Al navegar por
        este sitio o contactarnos, aceptas los presentes términos.
      </p>

      <h2>1. Objeto</h2>
      <p>
        Quimora Tech es un estudio de diseño y desarrollo web con sede en Cali, Colombia. A través
        de este sitio presentamos nuestros servicios y facilitamos el contacto con clientes
        potenciales. Este sitio tiene carácter informativo y no constituye, por sí mismo, una oferta
        comercial vinculante.
      </p>

      <h2>2. Servicios y cotizaciones</h2>
      <p>
        Los servicios, alcances, tiempos y precios mostrados en el sitio son de carácter orientativo
        y pueden variar según las necesidades de cada proyecto. El alcance definitivo, el valor y
        las condiciones de cada trabajo se acordarán por escrito mediante una propuesta o cotización
        específica antes de iniciar cualquier desarrollo.
      </p>

      <h2>3. Precios</h2>
      <p>
        Los valores de referencia publicados están expresados en pesos colombianos (COP) y no
        incluyen, salvo indicación expresa, costos de terceros como dominios, alojamiento,
        licencias, pasarelas de pago o servicios externos. El precio final se confirmará en la
        cotización correspondiente.
      </p>

      <h2>4. Propiedad intelectual</h2>
      <p>
        Los contenidos de este sitio (textos, diseño, gráficos y código) pertenecen a Quimora Tech,
        salvo indicación contraria. La titularidad de los entregables desarrollados para un cliente
        se transferirá conforme a lo pactado en el contrato o propuesta de cada proyecto, por lo
        general una vez completado el pago acordado.
      </p>

      <h2>5. Obligaciones del usuario</h2>
      <p>Al usar este sitio y contactarnos, te comprometes a:</p>
      <ul>
        <li>Proporcionar información veraz en el formulario de contacto.</li>
        <li>No usar el sitio con fines ilícitos o que puedan dañar a Quimora Tech o a terceros.</li>
        <li>Respetar los derechos de propiedad intelectual antes mencionados.</li>
      </ul>

      <h2>6. Limitación de responsabilidad</h2>
      <p>
        Procuramos que la información del sitio esté actualizada y sea correcta, pero no
        garantizamos que esté libre de errores u omisiones. Quimora Tech no será responsable por
        daños derivados del uso del sitio o de la imposibilidad de acceder a él. Los enlaces a
        sitios de terceros se ofrecen por conveniencia y no implican respaldo sobre su contenido.
      </p>

      <h2>7. Protección de datos</h2>
      <p>
        El tratamiento de los datos personales que nos facilitas se rige por nuestra{" "}
        <a href="/privacidad">Política de Privacidad</a>, elaborada conforme a la Ley 1581 de 2012
        de Colombia.
      </p>

      <h2>8. Modificaciones</h2>
      <p>
        Podemos actualizar estos Términos en cualquier momento. La versión vigente será siempre la
        publicada en esta página, con su fecha de última actualización.
      </p>

      <h2>9. Ley aplicable</h2>
      <p>
        Estos Términos se rigen por las leyes de la República de Colombia. Cualquier controversia se
        someterá a la jurisdicción de los tribunales competentes de la ciudad de Cali.
      </p>

      <h2>10. Contacto</h2>
      <p>
        Para cualquier consulta sobre estos Términos, escríbenos a{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </>
  );
}

/** Traducción de cortesía; en caso de discrepancia prevalece la versión en español. */
function TermsBodyEn() {
  return (
    <>
      <p>
        <em>
          This is a courtesy translation. In case of any discrepancy, the{" "}
          <a href={localizePath(PATH, "es")} hrefLang="es-CO" lang="es">
            Spanish version
          </a>{" "}
          prevails.
        </em>
      </p>

      <p>
        These Terms and Conditions govern the use of the <strong>Quimora Tech</strong> website and
        the general framework of the web design and development services we offer. By browsing this
        site or contacting us, you accept these terms.
      </p>

      <h2>1. Purpose</h2>
      <p>
        Quimora Tech is a web design and development studio based in Cali, Colombia. Through this
        site we present our services and make it easy for potential clients to contact us. This site
        is informational and does not, in itself, constitute a binding commercial offer.
      </p>

      <h2>2. Services and quotes</h2>
      <p>
        The services, scopes, timelines and prices shown on the site are for guidance only and may
        vary according to the needs of each project. The final scope, price and conditions of each
        job will be agreed in writing through a specific proposal or quote before any development
        begins.
      </p>

      <h2>3. Prices</h2>
      <p>
        Published reference prices are expressed in Colombian pesos (COP) and, unless expressly
        stated otherwise, do not include third-party costs such as domains, hosting, licenses,
        payment gateways or external services. The final price will be confirmed in the
        corresponding quote.
      </p>

      <h2>4. Intellectual property</h2>
      <p>
        The contents of this site (texts, design, graphics and code) belong to Quimora Tech unless
        otherwise indicated. Ownership of the deliverables developed for a client will be
        transferred as agreed in the contract or proposal for each project, generally once the
        agreed payment has been completed.
      </p>

      <h2>5. User obligations</h2>
      <p>By using this site and contacting us, you agree to:</p>
      <ul>
        <li>Provide truthful information in the contact form.</li>
        <li>
          Not use the site for unlawful purposes or in ways that may harm Quimora Tech or others.
        </li>
        <li>Respect the intellectual property rights mentioned above.</li>
      </ul>

      <h2>6. Limitation of liability</h2>
      <p>
        We strive to keep the information on the site current and accurate, but we do not guarantee
        that it is free of errors or omissions. Quimora Tech will not be liable for damages arising
        from the use of the site or the inability to access it. Links to third-party sites are
        provided for convenience and do not imply endorsement of their content.
      </p>

      <h2>7. Data protection</h2>
      <p>
        The processing of the personal data you provide to us is governed by our{" "}
        <a href={localizePath("/privacidad", "en")}>Privacy Policy</a>, prepared in accordance with
        Colombia's Law 1581 of 2012.
      </p>

      <h2>8. Changes</h2>
      <p>
        We may update these Terms at any time. The version in force will always be the one published
        on this page, with its last-updated date.
      </p>

      <h2>9. Governing law</h2>
      <p>
        These Terms are governed by the laws of the Republic of Colombia. Any dispute will be
        submitted to the jurisdiction of the competent courts of the city of Cali.
      </p>

      <h2>10. Contact</h2>
      <p>
        For any questions about these Terms, write to us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </>
  );
}
