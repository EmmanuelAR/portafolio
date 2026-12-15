import type { Lang } from "./i18n";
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
      "En la asesoría «El empleado que no se cansa» hay un diagnóstico previo: revisamos los pain points del negocio y qué se puede optimizar con Grok Bot, para no llegar desde cero. La sesión es personalizada, con las horas que se necesiten: te explico la herramienta, te doy un norte y creamos la base de cada bot para que el equipo siga solo. El soporte queda de por vida. Redes, plata e inventario son ejemplos de lo que podemos atacar; cada sesión arranca por lo que más te frena.",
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
      "The advisory «The employee who never gets tired» starts with a diagnosis: we review the business pain points and what can be optimized with Grok Bot, so we don't start from zero. The session is tailored and takes as many hours as it needs: I explain the tool, give you a direction, and we build the base of each bot so the team can continue on its own. Support stays for life. Social media, finances, and inventory are examples of what we can tackle; each session starts with what's slowing you down most.",
    ctaButton: "I want my employee who never gets tired",
  },
};

const empleadoQueNoSeCansa: Advisory = {
  slug: "el-empleado-que-no-se-cansa",
  es: {
    title: "El empleado que no se cansa",
    metaTitle: "Automatizá tu negocio con IA: asesoría en Costa Rica · Emmanuel Agüero",
    tagline: "Asesoría de automatización para emprendedores",
    metaDescription:
      "¿Seguís respondiendo mensajes, cotizaciones y recordatorios a mano? Diagnóstico previo, sesión con las horas que se necesiten y soporte de por vida con Grok Bot.",
    hookShort:
      "¿Seguís respondiendo los mismos mensajes, cotizaciones y recordatorios a mano?",
    hookLabel: "El problema",
    hookTitle:
      "¿Seguís respondiendo los mismos mensajes, cotizaciones y recordatorios a mano?",
    hookBody:
      "Cada hora que se te va en tareas repetitivas es una hora que no le dedicás a vender ni a crecer. Con diagnóstico previo y las horas que se necesiten, creamos la base de cada bot para que lo haga Grok Bot, no vos.",
    serviceLabel: "Servicio",
    aboutHeading: "De qué trata",
    about: [
      "Diagnóstico previo: antes de la sesión revisamos los pain points del negocio y qué se puede optimizar con Grok Bot, para no llegar desde cero.",
      "Sesión personalizada, con las horas que se necesiten: te explico la herramienta, te doy un norte y creamos la base de cada bot para que el equipo siga solo.",
      "Soporte de Emmanuel de por vida.",
    ],
    deliverablesHeading: "Qué te vas a llevar",
    deliverables: [
      "El diagnóstico de los pain points y de lo que se puede optimizar con Grok Bot",
      "Un norte claro de la herramienta",
      "La base de cada bot, para que el equipo siga solo",
      "Soporte de Emmanuel de por vida",
    ],
    logisticsHeading: "Detalle",
    durationLabel: "Duración",
    duration: "Las horas que se necesiten",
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
    metaTitle: "Automate your business with AI: advisory in Costa Rica · Emmanuel Agüero",
    tagline: "Automation advisory for founders",
    metaDescription:
      "Still answering messages, quotes, and reminders by hand? A prior diagnosis, a session that takes as long as it needs, and lifetime support with Grok Bot.",
    hookShort: "Still answering the same messages, quotes, and reminders by hand?",
    hookLabel: "The problem",
    hookTitle: "Still answering the same messages, quotes, and reminders by hand?",
    hookBody:
      "Every hour spent on repetitive tasks is an hour you're not selling or growing. With a prior diagnosis and as many hours as it takes, we build the base of each bot so Grok Bot does it, not you.",
    serviceLabel: "Service",
    aboutHeading: "What it's about",
    about: [
      "Prior diagnosis: before the session we review the business pain points and what can be optimized with Grok Bot, so we don't start from zero.",
      "A tailored session, for as many hours as it takes: I explain the tool, give you a direction, and we build the base of each bot so the team can continue on its own.",
      "Lifetime support from Emmanuel.",
    ],
    deliverablesHeading: "What you leave with",
    deliverables: [
      "A diagnosis of the pain points and what can be optimized with Grok Bot",
      "A clear direction for the tool",
      "The base of each bot, so the team can continue on its own",
      "Lifetime support from Emmanuel",
    ],
    logisticsHeading: "Details",
    durationLabel: "Duration",
    duration: "As many hours as it takes",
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

export interface LandingFaq {
  question: string;
  answer: string;
}

export interface LandingIndustry {
  name: string;
  tasks: string[];
}

/** Copy that exists only on the ads landing, in both languages. */
export interface LandingCopy {
  /** Hero value proposition. The service title stays above it. */
  valueProp: string;
  promise: string;
  stepsHeading: string;
  steps: string[];
  industriesHeading: string;
  industriesNote: string;
  industries: LandingIndustry[];
  examplesHeading: string;
  examples: string[];
  bioHeading: string;
  bio: string;
  faqHeading: string;
  faq: LandingFaq[];
}

export const landingCopy: Record<Lang, LandingCopy> = {
  es: {
    valueProp: "Estudio tu negocio y te digo qué automatizar",
    promise:
      "Diagnóstico previo, una sesión con las horas que se necesiten y soporte de Emmanuel de por vida.",
    stepsHeading: "Cómo funciona",
    steps: [
      "Diagnóstico previo de tus pain points y de qué optimizar con Grok Bot.",
      "Sesión personalizada: creamos la base de cada bot.",
      "Salís sabiendo usarla, para que el equipo siga solo.",
      "Soporte de Emmanuel de por vida.",
    ],
    industriesHeading: "Ejemplos por industria",
    industriesNote: "Ejemplos ilustrativos, no son clientes reales",
    industries: [
      {
        name: "Mueblería",
        tasks: [
          "Contestar medidas, telas y tiempos de entrega",
          "Dar seguimiento a cotizaciones sin respuesta",
          "Avisar cuando llega un pedido o cambia el inventario",
        ],
      },
      {
        name: "Clínica dental",
        tasks: [
          "Contestar dudas de horarios y tratamientos",
          "Recordar citas y confirmaciones",
          "Dar seguimiento a quien pidió cita y no confirmó",
        ],
      },
      {
        name: "Boutique",
        tasks: [
          "Contestar tallas, colores y disponibilidad",
          "Avisar cuando llega mercadería o se acaba una talla",
          "Dar seguimiento a apartados",
        ],
      },
      {
        name: "Veterinaria",
        tasks: [
          "Contestar horarios, vacunas y qué llevar",
          "Recordar vacunas y controles",
          "Avisar cuando está listo un resultado o un pedido",
        ],
      },
    ],
    examplesHeading: "Ejemplos de tareas",
    examples: [
      "Contestar precios y horarios por WhatsApp",
      "Recordatorios de citas",
      "Publicar en redes",
    ],
    bioHeading: "Quién soy",
    bio: "Soy Emmanuel Agüero, ingeniero de software y fundador en Costa Rica. Uso bots para automatizar mi propio negocio.",
    faqHeading: "Preguntas frecuentes",
    faq: [
      {
        question: "¿Necesito saber de tecnología?",
        answer: "No. Lo armamos juntos en la sesión.",
      },
      {
        question: "¿Qué necesito tener?",
        answer:
          "Tu computadora y una cuenta de Grok Bot. Si no la tenés, te ayudo a crearla antes de la sesión.",
      },
      {
        question: "¿La suscripción de Grok Bot está incluida?",
        answer: "No, se paga aparte, directo a la herramienta.",
      },
    ],
  },
  en: {
    valueProp: "I study your business and tell you what to automate",
    promise:
      "A diagnosis beforehand, a session that takes as long as it needs, and lifetime support from Emmanuel.",
    stepsHeading: "How it works",
    steps: [
      "A prior diagnosis of the pain points and what to optimize with Grok Bot.",
      "A tailored session where we build the base of each bot.",
      "You leave knowing how to use it, so the team can continue on its own.",
      "Lifetime support from Emmanuel.",
    ],
    industriesHeading: "Examples by industry",
    industriesNote: "Illustrative examples, not real clients",
    industries: [
      {
        name: "Furniture store",
        tasks: [
          "Answer questions about sizes, fabrics, and delivery times",
          "Follow up on quotes that went quiet",
          "Notify when an order arrives or inventory changes",
        ],
      },
      {
        name: "Dental clinic",
        tasks: [
          "Answer questions about hours and treatments",
          "Send appointment reminders and confirmations",
          "Follow up when someone asked for a visit and didn't confirm",
        ],
      },
      {
        name: "Boutique",
        tasks: [
          "Answer questions about sizes, colors, and availability",
          "Notify when new stock arrives or a size runs out",
          "Follow up on items set aside",
        ],
      },
      {
        name: "Veterinary clinic",
        tasks: [
          "Answer questions about hours, vaccines, and what to bring",
          "Remind about vaccines and checkups",
          "Notify when a result or an order is ready",
        ],
      },
    ],
    examplesHeading: "Example tasks",
    examples: [
      "Answer prices and hours on WhatsApp",
      "Appointment reminders",
      "Post on social media",
    ],
    bioHeading: "Who I am",
    bio: "I'm Emmanuel Agüero, a software engineer and founder in Costa Rica. I use bots to automate my own business.",
    faqHeading: "Common questions",
    faq: [
      {
        question: "Do I need to know about technology?",
        answer: "No. We set it up together in the session.",
      },
      {
        question: "What do I need to have?",
        answer:
          "Your computer and a Grok Bot account. If you don't have one, I'll help you set it up before the session.",
      },
      {
        question: "Is the Grok Bot subscription included?",
        answer: "No, it's paid separately, directly to the tool.",
      },
    ],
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

/** Prefilled text for the ads landing. Spanish stays the original line; English is its own sentence. */
export function landingWhatsappMessage(lang: Lang): string {
  return lang === "en"
    ? "Hi, I'm here for The employee who never gets tired"
    : "Hola, vengo por El empleado que no se cansa";
}

/** Build a wa.me URL with a prefilled message. */
export function whatsappUrl(message: string): string {
  const base = LINKS.whatsapp.replace(/\/$/, "");
  return `${base}?text=${encodeURIComponent(message)}`;
}
