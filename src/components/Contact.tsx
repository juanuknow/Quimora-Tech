import { SplitMask } from "./SplitMask";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Mail, Check, MapPin, Clock, Globe } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { NewTabHint } from "./NewTabHint";
import { useNewTabNotice } from "../lib/new-tab";
import { localizePath, useLocale, type Localized } from "../lib/i18n";
import {
  FOCUS_RING,
  CONTACT_EMAIL,
  WHATSAPP_NUMBER_2,
  CONTACT_CITY,
  BUSINESS_HOURS,
  SERVICE_AREA,
  FORMSPREE_ENDPOINT,
  whatsappHref,
  trackEvent,
} from "../lib/site";

/* -------------------- Contact -------------------- */
const NEED_VALUES = ["web", "tienda", "software", "mantenimiento", "no-se"] as const;
type NeedValue = (typeof NEED_VALUES)[number];

function isNeedValue(value: string): value is NeedValue {
  return (NEED_VALUES as readonly string[]).includes(value);
}

const es = {
  needs: {
    web: "Página web o landing",
    tienda: "Tienda online",
    software: "Sistema o software a medida",
    mantenimiento: "Mantenimiento de mi web",
    "no-se": "Aún no lo sé, necesito orientación",
  } as Record<NeedValue, string>,
  errors: {
    name: "Cuéntanos tu nombre.",
    contact: "Déjanos un WhatsApp o un correo para responderte.",
    email: "Ese correo no parece válido.",
    phone: "Ese número de WhatsApp no parece válido.",
    need: "Elige la opción que más se parezca a lo que necesitas.",
    consent: "Debes aceptar el tratamiento de tus datos para poder enviar la consulta.",
  },
  eyebrow: "Hablemos",
  title: "Cuéntanos sobre tu proyecto",
  intro:
    "Respondemos en menos de 24 horas con una propuesta clara. Sin compromiso y sin lenguaje técnico complicado.",
  whatsappMessage: "Hola, quiero una consulta gratis",
  line1: "WhatsApp línea 1",
  line2: "WhatsApp línea 2",
  line1Label: "Escribir por WhatsApp, línea 1",
  line2Label: "Escribir por WhatsApp, línea 2",
  sentTitle: "¡Mensaje enviado!",
  sentBody:
    "Gracias por escribirnos. Te responderemos en menos de 24 horas. Si prefieres, escríbenos directo por WhatsApp y te contestamos al instante.",
  sendAnother: "Enviar otro mensaje",
  nameLabel: "Nombre",
  namePlaceholder: "Tu nombre",
  businessLabel: "Nombre de tu negocio (opcional)",
  contactLegend: "¿Cómo te contactamos?",
  contactHelp: "Déjanos tu WhatsApp, tu correo o ambos.",
  phoneLabel: "WhatsApp",
  emailLabel: "Correo",
  emailPlaceholder: "tu@correo.com",
  needLabel: "¿Qué necesitas?",
  needPlaceholder: "Selecciona una opción",
  messageLabel: "Cuéntanos más (opcional)",
  messagePlaceholder: "Cuéntanos qué necesitas para tu negocio…",
  submitError: "No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.",
  submitting: "Enviando…",
  submit: "Enviar consulta",
  consentStart: "Acepto la",
  consentLink: "Política de Privacidad",
  consentEnd:
    "y autorizo que me contacten sobre mi consulta. Se usan proveedores tecnológicos para procesarla, como explica la política (Ley 1581 de 2012).",
};
const COPY: Localized<typeof es> = {
  es,
  en: {
    needs: {
      web: "Website or landing page",
      tienda: "Online store",
      software: "Custom system or software",
      mantenimiento: "Maintenance for my website",
      "no-se": "I'm not sure yet, I need guidance",
    },
    errors: {
      name: "Tell us your name.",
      contact: "Leave us a WhatsApp number or an email so we can reply.",
      email: "That email doesn't look valid.",
      phone: "That WhatsApp number doesn't look valid.",
      need: "Choose the option closest to what you need.",
      consent: "You must accept the processing of your data to send the inquiry.",
    },
    eyebrow: "Let's talk",
    title: "Tell us about your project",
    intro:
      "We reply within 24 hours with a clear proposal. No commitment and no complicated technical jargon.",
    whatsappMessage: "Hi, I'd like a free consultation",
    line1: "WhatsApp line 1",
    line2: "WhatsApp line 2",
    line1Label: "Message us on WhatsApp, line 1",
    line2Label: "Message us on WhatsApp, line 2",
    sentTitle: "Message sent!",
    sentBody:
      "Thanks for reaching out. We'll reply within 24 hours. If you prefer, message us directly on WhatsApp and we'll answer right away.",
    sendAnother: "Send another message",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    businessLabel: "Your business name (optional)",
    contactLegend: "How should we contact you?",
    contactHelp: "Leave us your WhatsApp, your email or both.",
    phoneLabel: "WhatsApp",
    emailLabel: "Email",
    emailPlaceholder: "you@email.com",
    needLabel: "What do you need?",
    needPlaceholder: "Select an option",
    messageLabel: "Tell us more (optional)",
    messagePlaceholder: "Tell us what your business needs…",
    submitError: "We couldn't send your message. Please try again or message us on WhatsApp.",
    submitting: "Sending…",
    submit: "Send inquiry",
    consentStart: "I accept the",
    consentLink: "Privacy Policy",
    consentEnd:
      "and authorize being contacted about my inquiry. Technology providers are used to process it, as the policy explains (Colombian Law 1581 of 2012).",
  },
};

const EMPTY_FORM = {
  name: "",
  business: "",
  phone: "",
  email: "",
  need: "",
  message: "",
  _gotcha: "",
};

type ContactErrors = {
  name?: string;
  contact?: string;
  phone?: string;
  email?: string;
  need?: string;
  consent?: string;
};

export function Contact() {
  const locale = useLocale();
  const t = COPY[locale];
  const newTabNotice = useNewTabNotice();
  const [form, setForm] = useState(EMPTY_FORM);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const needRef = useRef<HTMLSelectElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Al confirmarse el envío el formulario desaparece del DOM y con él el foco:
  // un lector de pantalla se quedaría sin ninguna señal de que salió bien. Se
  // mueve el foco al mensaje de confirmación para que se anuncie.
  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const update =
    (field: keyof typeof form) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = (data: typeof form): ContactErrors => {
    const next: ContactErrors = {};
    if (!data.name) next.name = t.errors.name;
    if (!data.phone && !data.email) next.contact = t.errors.contact;
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = t.errors.email;
    const phoneDigits = data.phone.replace(/\D/g, "");
    if (
      data.phone &&
      (!/^[\d+\-()\s]+$/.test(data.phone) || phoneDigits.length < 7 || phoneDigits.length > 15)
    )
      next.phone = t.errors.phone;
    if (!isNeedValue(data.need)) next.need = t.errors.need;
    if (!consent) next.consent = t.errors.consent;
    setErrors(next);
    return next;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(false);
    const data = {
      name: form.name.trim(),
      business: form.business.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      need: form.need.trim(),
      message: form.message.trim(),
      _gotcha: form._gotcha.trim(),
    };
    if (data._gotcha) {
      setSent(true);
      return;
    }
    const next = validate(data);
    if (next.name) nameRef.current?.focus();
    else if (next.contact || next.phone) phoneRef.current?.focus();
    else if (next.email) emailRef.current?.focus();
    else if (next.need) needRef.current?.focus();
    else if (next.consent) consentRef.current?.focus();
    if (Object.keys(next).length > 0 || !isNeedValue(data.need)) return;
    // Lo que llega al buzón va siempre en español (lo lee el equipo), sin
    // importar el idioma de la página; `idioma` indica en cuál responder.
    const needLabel = COPY.es.needs[data.need];

    setSubmitting(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          ...(data.business && { business: data.business }),
          ...(data.phone && { phone: data.phone }),
          ...(data.email && { email: data.email }),
          need: needLabel,
          ...(data.message && { message: data.message }),
          idioma: locale,
          consentimiento_ley_1581: "aceptado",
          _subject: `Nueva consulta de ${data.name} · ${needLabel} · Quimora Tech`,
        }),
      });
      if (!res.ok) throw new Error(`Formspree respondió ${res.status}`);
      setSent(true);
      trackEvent("generate_lead", { method: "contact_form", service: data.need });
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const fieldBase = `w-full rounded-md border bg-background px-4 py-3 text-ui text-foreground transition-colors placeholder:text-muted-foreground ${FOCUS_RING}`;

  return (
    <section id="contacto" className="border-t border-hairline bg-background">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Left: pitch + direct options */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-hairline/60 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {t.eyebrow}
            </span>
            <SplitMask
              text={t.title}
              className="mt-6 font-display text-3xl font-semibold leading-[1.2] tracking-tight text-brand md:text-display"
            />
            <p className="mt-4 max-w-md text-base text-foreground/80 md:text-body">{t.intro}</p>
            <div className="mt-8 flex flex-col gap-4">
              <a
                href={whatsappHref(t.whatsappMessage)}
                onClick={() => trackEvent("contact", { method: "whatsapp", location: "contacto" })}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.line1Label} ${newTabNotice}`}
                className={`inline-flex items-center gap-3 rounded-md text-sm text-foreground transition-colors hover:text-brand ${FOCUS_RING}`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                  <WhatsAppIcon size={18} />
                </span>
                {t.line1}
                <NewTabHint />
              </a>
              <a
                href={whatsappHref(t.whatsappMessage, WHATSAPP_NUMBER_2)}
                onClick={() =>
                  trackEvent("contact", { method: "whatsapp", location: "contacto-linea-2" })
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.line2Label} ${newTabNotice}`}
                className={`inline-flex items-center gap-3 rounded-md text-sm text-foreground transition-colors hover:text-brand ${FOCUS_RING}`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                  <WhatsAppIcon size={18} />
                </span>
                {t.line2}
                <NewTabHint />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={`inline-flex items-center gap-3 rounded-md text-sm text-foreground transition-colors hover:text-brand ${FOCUS_RING}`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                  <Mail size={18} />
                </span>
                {CONTACT_EMAIL}
              </a>
            </div>
            <div className="mt-6 flex flex-col gap-4 border-t border-hairline pt-6">
              <div className="inline-flex items-center gap-3 text-sm text-foreground">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"
                >
                  <MapPin size={18} />
                </span>
                {CONTACT_CITY}
              </div>
              <div className="inline-flex items-center gap-3 text-sm text-foreground">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"
                >
                  <Clock size={18} />
                </span>
                {BUSINESS_HOURS[locale]}
              </div>
              <div className="inline-flex items-center gap-3 text-sm text-foreground">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"
                >
                  <Globe size={18} />
                </span>
                {SERVICE_AREA[locale]}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-2xl border border-hairline bg-hairline/40 p-6 md:p-8">
            {sent ? (
              <div
                ref={successRef}
                role="status"
                tabIndex={-1}
                className="flex h-full min-h-[320px] flex-col items-center justify-center text-center focus:outline-none"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white">
                  <Check size={28} />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                  {t.sentTitle}
                </h3>
                <p className="mt-2 max-w-sm text-sm text-foreground/70">{t.sentBody}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm(EMPTY_FORM);
                    setConsent(false);
                    setErrors({});
                    setSubmitError(false);
                    // El botón que se pulsó desaparece: el foco pasa al primer campo.
                    requestAnimationFrame(() => nameRef.current?.focus());
                  }}
                  className={`mt-6 rounded-md font-display text-sm font-semibold text-brand underline-offset-4 hover:underline ${FOCUS_RING}`}
                >
                  {t.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <input
                  type="text"
                  name="_gotcha"
                  value={form._gotcha}
                  onChange={update("_gotcha")}
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div>
                  <label
                    htmlFor="cf-name"
                    className="font-display text-sm font-medium text-foreground"
                  >
                    {t.nameLabel}{" "}
                    <span aria-hidden="true" className="text-accent-strong">
                      *
                    </span>
                  </label>
                  <input
                    id="cf-name"
                    name="name"
                    ref={nameRef}
                    type="text"
                    autoComplete="name"
                    maxLength={80}
                    value={form.name}
                    onChange={update("name")}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "cf-name-err" : undefined}
                    className={`mt-2 ${fieldBase} ${errors.name ? "border-destructive" : "border-input"}`}
                    placeholder={t.namePlaceholder}
                  />
                  {errors.name && (
                    <p id="cf-name-err" className="mt-1.5 text-xs text-destructive-strong">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cf-business"
                    className="font-display text-sm font-medium text-foreground"
                  >
                    {t.businessLabel}
                  </label>
                  <input
                    id="cf-business"
                    name="business"
                    type="text"
                    autoComplete="organization"
                    maxLength={80}
                    value={form.business}
                    onChange={update("business")}
                    className={`mt-2 ${fieldBase} border-input`}
                  />
                </div>

                <fieldset className="min-w-0">
                  <legend className="font-display text-sm font-medium text-foreground">
                    {t.contactLegend}{" "}
                    <span aria-hidden="true" className="text-accent-strong">
                      *
                    </span>
                  </legend>
                  <p id="cf-contact-help" className="mt-2 text-sm text-muted-foreground">
                    {t.contactHelp}
                  </p>
                  <div className="mt-3 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cf-phone"
                        className="font-display text-sm font-medium text-foreground"
                      >
                        {t.phoneLabel}
                      </label>
                      <input
                        id="cf-phone"
                        name="phone"
                        ref={phoneRef}
                        type="tel"
                        autoComplete="tel"
                        maxLength={20}
                        value={form.phone}
                        onChange={update("phone")}
                        aria-invalid={!!(errors.contact || errors.phone)}
                        aria-describedby={[
                          "cf-contact-help",
                          errors.contact && "cf-contact-err",
                          errors.phone && "cf-phone-err",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        className={`mt-2 ${fieldBase} ${errors.contact || errors.phone ? "border-destructive" : "border-input"}`}
                        placeholder="+57 300 000 0000"
                      />
                      {errors.phone && (
                        <p id="cf-phone-err" className="mt-1.5 text-xs text-destructive-strong">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="cf-email"
                        className="font-display text-sm font-medium text-foreground"
                      >
                        {t.emailLabel}
                      </label>
                      <input
                        id="cf-email"
                        name="email"
                        ref={emailRef}
                        type="email"
                        autoComplete="email"
                        maxLength={120}
                        value={form.email}
                        onChange={update("email")}
                        aria-invalid={!!(errors.contact || errors.email)}
                        aria-describedby={[
                          "cf-contact-help",
                          errors.contact && "cf-contact-err",
                          errors.email && "cf-email-err",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        className={`mt-2 ${fieldBase} ${errors.contact || errors.email ? "border-destructive" : "border-input"}`}
                        placeholder={t.emailPlaceholder}
                      />
                      {errors.email && (
                        <p id="cf-email-err" className="mt-1.5 text-xs text-destructive-strong">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>
                  {errors.contact && (
                    <p id="cf-contact-err" className="mt-1.5 text-xs text-destructive-strong">
                      {errors.contact}
                    </p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor="cf-need"
                    className="font-display text-sm font-medium text-foreground"
                  >
                    {t.needLabel}{" "}
                    <span aria-hidden="true" className="text-accent-strong">
                      *
                    </span>
                  </label>
                  <select
                    id="cf-need"
                    name="need"
                    ref={needRef}
                    value={form.need}
                    onChange={update("need")}
                    aria-required="true"
                    aria-invalid={!!errors.need}
                    aria-describedby={errors.need ? "cf-need-err" : undefined}
                    className={`mt-2 min-w-0 ${fieldBase} ${errors.need ? "border-destructive" : "border-input"}`}
                  >
                    <option value="" disabled>
                      {t.needPlaceholder}
                    </option>
                    {NEED_VALUES.map((value) => (
                      <option key={value} value={value}>
                        {t.needs[value]}
                      </option>
                    ))}
                  </select>
                  {errors.need && (
                    <p id="cf-need-err" className="mt-1.5 text-xs text-destructive-strong">
                      {errors.need}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cf-message"
                    className="font-display text-sm font-medium text-foreground"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={4}
                    maxLength={1000}
                    value={form.message}
                    onChange={update("message")}
                    className={`mt-2 resize-y ${fieldBase} border-input`}
                    placeholder={t.messagePlaceholder}
                  />
                </div>

                <div>
                  <label className="flex min-h-11 cursor-pointer items-start gap-3 text-xs leading-[1.6] text-foreground/80">
                    <input
                      ref={consentRef}
                      id="cf-consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (e.target.checked)
                          setErrors((prev) => ({ ...prev, consent: undefined }));
                      }}
                      aria-invalid={!!errors.consent}
                      aria-describedby={errors.consent ? "cf-consent-err" : undefined}
                      className={`mt-0.5 size-5 shrink-0 accent-brand ${FOCUS_RING}`}
                    />
                    <span>
                      {t.consentStart}{" "}
                      <a
                        href={localizePath("/privacidad", locale)}
                        className="underline underline-offset-2 hover:text-brand"
                      >
                        {t.consentLink}
                      </a>{" "}
                      {t.consentEnd}
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="cf-consent-err" className="mt-1.5 text-xs text-destructive-strong">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive-strong"
                  >
                    {t.submitError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className={`inline-flex h-14 items-center justify-center rounded-md bg-cta px-8 font-display text-ui font-semibold text-white transition duration-200 hover:bg-cta-hover disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98] ${FOCUS_RING}`}
                >
                  {submitting ? t.submitting : t.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
