import type { Lang } from "./i18n";
import { whatsappMessage } from "./asesoriaLanding";
import { LINKS } from "./content";

export interface AdvisoryCopy {
  title: string;
  tagline: string;
  /**
   * Document title for the /asesorias landing when this is the only service.
   * Not shown on the page. Absent services keep `${title} · site name`.
   */
  metaTitle?: string;
  /** SEO / Open Graph description (not shown on the page body). */
  metaDescription: string;
  /** Short pain-point line for the catalog card subtitle. */
  hookShort: string;
  hookLabel: string;
  hookTitle: string;
  hookBody: string;
  serviceLabel: string;
  aboutHeading: string;
  about: string[];
  deliverablesHeading: string;
  deliverables: string[];
  logisticsHeading: string;
  durationLabel: string;
  duration: string;
  scheduleLabel: string;
  schedule: string;
  paymentLabel: string;
  payment: string;
  disclaimers: string[];
  whatsappCta: string;
  whatsappMessage: string;
}

export interface Advisory {
  slug: string;
  en: AdvisoryCopy;
  es: AdvisoryCopy;
}

export interface AsesoriasUiCopy {
  portfolioLink: string;
  advisoriesLink: string;
  backToList: string;
  heroHeading: string;
  heroSubtitle: string;
  painHeading: string;
  painIntro: string;
  painBullets: string[];
  painClosing: string;
  solutionText: string;
  ctaButton: string;
}

export const asesoriasUi: Record<Lang, AsesoriasUiCopy> = {
  es: {
    portfolioLink: "portafolio",
    advisoriesLink: "asesorías",
    backToList: "todas las asesorías",
    heroHeading: "Tu negocio necesita un empleado más. Que no se canse.",
    heroSubtitle:
      "Te ayudo a automatizar con inteligencia artificial las tareas que te roban el día, sin que tengás que saber programar.",
    painHeading:
      "Seamos honestos: tu negocio no está creciendo porque vos sos el cuello de botella.",
    painIntro:
      "Arrancaste para ser dueño de tu tiempo y hoy sos el empleado más cansado de tu propio negocio.",
    painBullets: [
      "Las redes se quedan sin publicar semanas enteras y los mensajes de clientes esperan hasta la noche.",
      "Las cuentas, los cobros y los gastos viven en un enredo de chats y hojas, y no sabés con certeza cuánto estás ganando.",
      "Te enterás de que se acabó el inventario cuando el cliente ya te lo está pidiendo.",
    ],
    painClosing:
      "Mientras hacés todo a mano, otros negocios con menos talento que el tuyo ya están creciendo con IA.",
    solutionText:
      "Estudio tu negocio y te digo qué automatizar. Hay un diagnóstico previo de lo que te quita tiempo, una sesión de unos 90 minutos donde te enseño a usar Grok Bot y salís con tus primeras tareas funcionando, y 7 días de dudas por WhatsApp.",
    ctaButton: "Quiero mi empleado que no se cansa",
  },
  en: {
    portfolioLink: "portfolio",
    advisoriesLink: "consulting",
    backToList: "all consulting",
    heroHeading: "Your business needs one more employee. One who doesn't get tired.",
    heroSubtitle:
      "I help you automate with AI the tasks that steal your day, without needing to know how to code.",
    painHeading:
      "Let's be honest: your business isn't growing because you are the bottleneck.",
    painIntro:
      "You started to own your time and today you're the most exhausted employee of your own business.",
    painBullets: [
      "Social media goes unpublished for weeks and customer messages wait until night.",
      "Finances, invoices, and expenses live in a tangle of chats and spreadsheets, and you don't know for sure how much you're making.",
      "You find out inventory ran out when the customer is already asking for it.",
    ],
    painClosing:
      "While you do everything by hand, other businesses with less talent than yours are already growing with AI.",
    solutionText:
      "I study your business and tell you what to automate. There is a prior diagnosis of what takes your time, a session of about 90 minutes where I teach you to use Grok Bot and you leave with your first tasks running, and 7 days of questions on WhatsApp.",
    ctaButton: "I want my employee who never gets tired",
  },
};

const empleadoQueNoSeCansa: Advisory = {
  slug: "el-empleado-que-no-se-cansa",
  es: {
    title: "El empleado que no se cansa",
    metaTitle: "Automatización de negocios con IA en Costa Rica · Emmanuel Agüero",
    tagline: "Asesoría de automatización para emprendedores",
    metaDescription:
      "Te ayudamos a automatizar tareas repetitivas y mejorar la atención a tus clientes. Consultoría e implementación de inteligencia artificial para pymes en Costa Rica.",
    hookShort:
      "¿Seguís respondiendo los mismos mensajes, cotizaciones y recordatorios a mano?",
    hookLabel: "El problema",
    hookTitle:
      "¿Seguís respondiendo los mismos mensajes, cotizaciones y recordatorios a mano?",
    hookBody:
      "Cada hora que se te va en tareas repetitivas es una hora que no le dedicás a vender ni a crecer. En la sesión te enseño a usar Grok Bot y salís con tus primeras tareas funcionando.",
    serviceLabel: "Servicio",
    aboutHeading: "De qué trata",
    about: [
      "Diagnóstico previo de lo que te quita tiempo.",
      "En la sesión te enseño a usar Grok Bot y salís con tus primeras tareas funcionando.",
      "7 días de dudas por WhatsApp.",
    ],
    deliverablesHeading: "Qué te vas a llevar",
    deliverables: [
      "El diagnóstico de lo que te quita tiempo",
      "Tus primeras tareas funcionando",
      "7 días para escribirme cualquier duda por WhatsApp",
    ],
    logisticsHeading: "Detalle",
    durationLabel: "Duración",
    duration: "Unos 90 minutos",
    scheduleLabel: "Horario",
    schedule: "A coordinar",
    paymentLabel: "Pago",
    payment: "Pago único · SINPE Móvil o transferencia",
    disclaimers: [
      "Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa.",
      "La suscripción a Grok Bot es un pago mensual aparte, que se paga directamente a la herramienta, y no está incluida en la sesión.",
      "No se procesan datos sensibles ni información financiera confidencial durante la sesión. El criterio contable o legal corresponde a un profesional.",
    ],
    whatsappCta: "Escribime por WhatsApp",
    whatsappMessage:
      "Hola Emmanuel, me interesa la asesoría «El empleado que no se cansa». ¿Me compartís disponibilidad y detalles?",
  },
  en: {
    title: "The employee who never gets tired",
    metaTitle: "Business automation with AI in Costa Rica · Emmanuel Agüero",
    tagline: "Automation advisory for founders",
    metaDescription:
      "We help you automate repetitive tasks and improve how you look after your customers. AI consulting and implementation for small businesses in Costa Rica.",
    hookShort: "Still answering the same messages, quotes, and reminders by hand?",
    hookLabel: "The problem",
    hookTitle: "Still answering the same messages, quotes, and reminders by hand?",
    hookBody:
      "Every hour spent on repetitive tasks is an hour you're not selling or growing. In the session I teach you to use Grok Bot and you leave with your first tasks running.",
    serviceLabel: "Service",
    aboutHeading: "What it's about",
    about: [
      "A prior diagnosis of what takes your time.",
      "In the session I teach you to use Grok Bot and you leave with your first tasks running.",
      "7 days of questions on WhatsApp.",
    ],
    deliverablesHeading: "What you leave with",
    deliverables: [
      "A diagnosis of what takes your time",
      "Your first tasks running",
      "7 days to message me any question on WhatsApp",
    ],
    logisticsHeading: "Details",
    durationLabel: "Duration",
    duration: "About 90 minutes",
    scheduleLabel: "Schedule",
    schedule: "To be coordinated",
    paymentLabel: "Payment",
    payment: "One-time payment · SINPE Móvil or bank transfer",
    disclaimers: [
      "Independent service. Not an official service and not affiliated with any company.",
      "A Grok Bot subscription is a separate monthly fee paid directly to the tool and is not included in the session.",
      "No sensitive data or confidential financial information is processed during the session. Accounting or legal judgment belongs to a professional.",
    ],
    whatsappCta: "Message me on WhatsApp",
    whatsappMessage:
      "Hi Emmanuel — I'm interested in the advisory «The employee who never gets tired». Can you share availability and details?",
  },
};

const ADVISORIES: Advisory[] = [empleadoQueNoSeCansa];

export function getAdvisories(): Advisory[] {
  return ADVISORIES;
}

export function getAdvisory(slug: string): Advisory | undefined {
  return ADVISORIES.find((a) => a.slug === slug);
}

export function advisorySlugs(): string[] {
  return ADVISORIES.map((a) => a.slug);
}

export function advisoryCopy(advisory: Advisory, lang: Lang): AdvisoryCopy {
  return advisory[lang];
}

/** Prefilled text for the main landing button. */
export function landingWhatsappMessage(lang: Lang): string {
  return whatsappMessage(lang, "hero");
}

/** Build a wa.me URL with a prefilled message. */
export function whatsappUrl(message: string): string {
  const base = LINKS.whatsapp.replace(/\/$/, "");
  return `${base}?text=${encodeURIComponent(message)}`;
}
