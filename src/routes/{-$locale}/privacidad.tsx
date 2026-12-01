import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "../../components/LegalPage";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from "../../lib/site";
import { localizePath, routeLocale, useLocale, type Localized } from "../../lib/i18n";
import { pageHead } from "../../lib/page-head";

const PATH = "/privacidad";

const META: Localized<{ title: string; description: string; heading: string; updated: string }> = {
  es: {
    title: "Política de Privacidad · Quimora Tech",
    description:
      "Política de tratamiento de datos personales de Quimora Tech conforme a la Ley 1581 de 2012 de Colombia.",
    heading: "Política de Privacidad",
    updated: "22 de noviembre de 2026",
  },
  en: {
    title: "Privacy Policy · Quimora Tech",
    description:
      "Quimora Tech's personal data processing policy, in accordance with Colombia's Law 1581 of 2012.",
    heading: "Privacy Policy",
    updated: "November 22, 2026",
  },
};

export const Route = createFileRoute("/{-$locale}/privacidad")({
  head: ({ params }) => {
    const locale = routeLocale(params);
    const { title, description } = META[locale];
    return pageHead({ path: PATH, locale, title, description });
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  const locale = useLocale();
  const { heading, updated } = META[locale];
  return (
    <LegalPage title={heading} updated={updated}>
      {locale === "en" ? <PrivacyBodyEn /> : <PrivacyBodyEs />}
    </LegalPage>
  );
}

/** Texto vigente de la política. Es la versión que prevalece. */
function PrivacyBodyEs() {
  return (
    <>
      <p>
        En <strong>Quimora Tech</strong> valoramos y protegemos la privacidad de las personas que
        nos contactan. Esta Política describe cómo recolectamos, usamos y protegemos los datos
        personales, en cumplimiento de la <strong>Ley 1581 de 2012</strong> y el{" "}
        <strong>Decreto 1377 de 2013</strong> de la República de Colombia sobre protección de datos
        personales (Habeas Data).
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <p>
        El responsable del tratamiento de los datos es <strong>Quimora Tech</strong>, con sede en
        Cali, Valle del Cauca, Colombia.
      </p>
      <ul>
        <li>
          Correo: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </li>
        <li>Teléfono / WhatsApp: {CONTACT_PHONE_DISPLAY}</li>
      </ul>

      <h2>2. Datos que recolectamos</h2>
      <p>
        Recolectamos únicamente los datos que nos proporcionas de forma voluntaria a través de
        nuestro formulario de contacto, WhatsApp o correo electrónico:
      </p>
      <ul>
        <li>Nombre completo.</li>
        <li>Nombre del negocio (opcional).</li>
        <li>
          WhatsApp o correo electrónico: al menos uno de los dos en el formulario de contacto.
        </li>
        <li>Tipo de servicio de interés.</li>
        <li>El mensaje o la información sobre tu proyecto que decidas compartir (opcional).</li>
      </ul>
      <p>No recolectamos datos sensibles ni información de menores de edad de forma intencional.</p>

      <h2>3. Finalidad del tratamiento</h2>
      <p>Usamos tus datos exclusivamente para:</p>
      <ul>
        <li>Responder a tu consulta y ponernos en contacto contigo.</li>
        <li>Elaborar una propuesta o cotización de nuestros servicios.</li>
        <li>Dar seguimiento comercial a la solicitud que iniciaste.</li>
      </ul>
      <p>No vendemos, alquilamos ni compartimos tus datos con terceros para fines publicitarios.</p>

      <h2>4. Encargados y transferencia de datos</h2>
      <p>
        Para operar el sitio y recibir los mensajes del formulario utilizamos proveedores
        tecnológicos (por ejemplo, el servicio de recepción de formularios y la plataforma de
        alojamiento web). Estos proveedores actúan como encargados del tratamiento y solo procesan
        los datos para prestarnos el servicio. Algunos pueden almacenar información en servidores
        ubicados fuera de Colombia, siempre bajo estándares adecuados de seguridad.
      </p>

      <h2>5. Derechos del titular</h2>
      <p>
        Como titular de tus datos personales, y conforme a la Ley 1581 de 2012, tienes derecho a:
      </p>
      <ul>
        <li>Conocer, actualizar y rectificar tus datos personales.</li>
        <li>Solicitar prueba de la autorización otorgada.</li>
        <li>Ser informado sobre el uso que se les ha dado.</li>
        <li>Presentar quejas ante la Superintendencia de Industria y Comercio (SIC).</li>
        <li>Revocar la autorización y/o solicitar la supresión de tus datos.</li>
        <li>Acceder de forma gratuita a tus datos personales tratados.</li>
      </ul>

      <h2>6. Cómo ejercer tus derechos</h2>
      <p>
        Puedes ejercer cualquiera de estos derechos escribiéndonos a{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Atenderemos tu solicitud en los
        plazos que establece la ley (consultas en un máximo de 10 días hábiles y reclamos en un
        máximo de 15 días hábiles).
      </p>

      <h2>7. Conservación de los datos</h2>
      <p>
        Conservamos tus datos durante el tiempo necesario para atender tu solicitud y gestionar la
        relación comercial. Cuando ya no sean necesarios, o si solicitas su supresión, serán
        eliminados de nuestros registros.
      </p>

      <h2>8. Seguridad</h2>
      <p>
        Aplicamos medidas técnicas y organizativas razonables para proteger tus datos frente a
        acceso no autorizado, pérdida o alteración. El sitio se sirve mediante conexión cifrada
        (HTTPS).
      </p>

      <h2>9. Cambios en esta política</h2>
      <p>
        Podemos actualizar esta Política de Privacidad en cualquier momento. La versión vigente será
        siempre la publicada en esta página, con su fecha de última actualización.
      </p>

      <h2>10. Contacto</h2>
      <p>
        Si tienes dudas sobre esta política o sobre el tratamiento de tus datos, escríbenos a{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </>
  );
}

/** Traducción de cortesía; en caso de discrepancia prevalece la versión en español. */
function PrivacyBodyEn() {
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
        At <strong>Quimora Tech</strong> we value and protect the privacy of the people who contact
        us. This Policy describes how we collect, use and protect personal data, in compliance with{" "}
        <strong>Law 1581 of 2012</strong> and <strong>Decree 1377 of 2013</strong> of the Republic
        of Colombia on the protection of personal data (Habeas Data).
      </p>

      <h2>1. Data controller</h2>
      <p>
        The controller responsible for processing the data is <strong>Quimora Tech</strong>, based
        in Cali, Valle del Cauca, Colombia.
      </p>
      <ul>
        <li>
          Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </li>
        <li>Phone / WhatsApp: {CONTACT_PHONE_DISPLAY}</li>
      </ul>

      <h2>2. Data we collect</h2>
      <p>
        We only collect the data you voluntarily provide through our contact form, WhatsApp or
        email:
      </p>
      <ul>
        <li>Full name.</li>
        <li>Business name (optional).</li>
        <li>WhatsApp or email: at least one of the two in the contact form.</li>
        <li>Type of service you are interested in.</li>
        <li>The message or information about your project that you choose to share (optional).</li>
      </ul>
      <p>We do not intentionally collect sensitive data or information about minors.</p>

      <h2>3. Purpose of processing</h2>
      <p>We use your data exclusively to:</p>
      <ul>
        <li>Answer your inquiry and get in touch with you.</li>
        <li>Prepare a proposal or quote for our services.</li>
        <li>Follow up commercially on the request you started.</li>
      </ul>
      <p>We do not sell, rent or share your data with third parties for advertising purposes.</p>

      <h2>4. Data processors and data transfers</h2>
      <p>
        To run the website and receive form messages we use technology providers (for example, the
        form-handling service and the web hosting platform). These providers act as data processors
        and only process the data to provide their service to us. Some may store information on
        servers located outside Colombia, always under adequate security standards.
      </p>

      <h2>5. Rights of the data subject</h2>
      <p>
        As the owner of your personal data, and in accordance with Law 1581 of 2012, you have the
        right to:
      </p>
      <ul>
        <li>Know, update and correct your personal data.</li>
        <li>Request proof of the authorization you granted.</li>
        <li>Be informed about how your data has been used.</li>
        <li>
          File complaints with the Superintendence of Industry and Commerce (Superintendencia de
          Industria y Comercio, SIC).
        </li>
        <li>Revoke your authorization and/or request the deletion of your data.</li>
        <li>Access the personal data being processed free of charge.</li>
      </ul>

      <h2>6. How to exercise your rights</h2>
      <p>
        You can exercise any of these rights by writing to us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We will handle your request within
        the time limits set by law (inquiries within a maximum of 10 business days and claims within
        a maximum of 15 business days).
      </p>

      <h2>7. Data retention</h2>
      <p>
        We keep your data for as long as necessary to handle your request and manage the business
        relationship. When it is no longer needed, or if you request its deletion, it will be
        removed from our records.
      </p>

      <h2>8. Security</h2>
      <p>
        We apply reasonable technical and organizational measures to protect your data against
        unauthorized access, loss or alteration. The website is served over an encrypted connection
        (HTTPS).
      </p>

      <h2>9. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy at any time. The version in force will always be the one
        published on this page, with its last-updated date.
      </p>

      <h2>10. Contact</h2>
      <p>
        If you have questions about this policy or about how your data is processed, write to us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </>
  );
}
