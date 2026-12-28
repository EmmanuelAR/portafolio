import type { Lang } from "./i18n";

/** Swap this file when a new photo is ready. Width and height match the optimized asset. */
export const EMMANUEL_PHOTO = {
  src: "/asesorias/emmanuel.jpg",
  alt: "Emmanuel Agüero trabajando con una laptop",
  width: 908,
  height: 1364,
} as const;

/** Instagram reel shown once, in the hero. No query string. */
export const HERO_VIDEO_URL = "https://www.instagram.com/reel/Df3oZighBw8/";

/** Cases stay in code and off the page until Wilson Barbershop and Cerebox authorize publication. */
export const SHOW_CASES = false;

export const CASE_ENTRIES = [
  { key: "wilson-barbershop", quote: "", metric: "", body: "" },
  { key: "cerebox", quote: "", metric: "", body: "" },
] as const;

export const SUPPORT_HOURS = {
  es: "de 8:00 a. m. a 10:00 p. m., hora de Costa Rica",
  en: "from 8:00 a.m. to 10:00 p.m., Costa Rica time",
} as const;

export type MessageKey =
  | "hero"
  | "discovery"
  | "sessionPackage"
  | "setup"
  | "monthly"
  | "exploratory";

/** General CTAs only. Package-card messages stay on their own text. */
const GENERAL_WHATSAPP_KEYS = new Set<MessageKey>([
  "hero",
  "exploratory",
]);

export const INSTAGRAM_WHATSAPP = {
  es: "Hola Emmanuel, vi tu contenido en Instagram y quiero que revisés mi negocio para ver qué le automatizarías.",
  en: "Hi Emmanuel, I saw your content on Instagram and I want you to review my business to see what you would automate for it.",
} as const;

/** Split so the visitor's marks can go between the opening and the question. */
export const HERO_MESSAGE = {
  es: {
    opening: "Hola Emmanuel, quiero automatizar una tarea de mi negocio.",
    ask: "¿Me ayudás a ver por dónde empezar?",
  },
  en: {
    opening: "Hi Emmanuel, I want to automate a task in my business.",
    ask: "Can you help me see where to start?",
  },
} as const;

const MESSAGES: Record<Lang, Record<MessageKey, string>> = {
  es: {
    hero: `${HERO_MESSAGE.es.opening} ${HERO_MESSAGE.es.ask}`,
    discovery: "Hola, me interesa el paquete Diagnóstico. Quiero saber qué puedo automatizar en mi negocio.",
    sessionPackage: "Hola, me interesa la Sesión de automatización. Quiero automatizar una tarea de mi negocio.",
    setup: "Hola, me interesa la Implementación completa. Quiero implementar automatizaciones en mi negocio.",
    monthly: "Hola, me interesa el Acompañamiento mensual. Quiero seguir mejorando las automatizaciones de mi negocio.",
    exploratory: "Hola Emmanuel, quiero agendar la llamada exploratoria de 15 minutos.",
  },
  en: {
    hero: `${HERO_MESSAGE.en.opening} ${HERO_MESSAGE.en.ask}`,
    discovery: "Hi, I'm interested in the Discovery package. I want to know what I can automate in my business.",
    sessionPackage: "Hi, I'm interested in the Business Automation Session. I want to automate a task in my business.",
    setup: "Hi, I'm interested in Business Setup. I want to implement automations in my business.",
    monthly: "Hi, I'm interested in the monthly support. I want to keep improving my business's automations.",
    exploratory: "Hi Emmanuel, I want to book the 15-minute exploratory call.",
  },
};

export function whatsappMessage(lang: Lang, key: MessageKey): string {
  return MESSAGES[lang][key];
}

/** Instagram visits replace general CTAs. Package cards keep their own prefilled message. */
export function whatsappMessageForSource(lang: Lang, key: MessageKey, utmSource?: string | null): string {
  if (utmSource === "instagram" && GENERAL_WHATSAPP_KEYS.has(key)) return INSTAGRAM_WHATSAPP[lang];
  return MESSAGES[lang][key];
}

export const HEADLINE_A = {
  es: "Tu negocio puede hacer más, sin que vos tengás que trabajar más.",
  en: "Your business can do more, without you having to work more.",
} as const;

/** Shown only when NEXT_PUBLIC_ASESORIA_AB=1 assigns variant B. */
export const HEADLINE_B = {
  es: "Dejá de contestar lo mismo todos los días.",
  en: "Stop answering the same questions every day.",
} as const;

const copy = {
  es: {
    kicker: "Automatización e inteligencia artificial para negocios",
    subtitle: "Montamos con vos un asistente que contesta, agenda y da seguimiento. No tenés que programar nada.",
    primaryCta: "Quiero automatizar mi negocio",
    includedLink: "Ver qué incluye la asesoría",
    discoverCta: "Descubrí qué podés automatizar",
    support: "Sesión de 90 minutos · 7 días de dudas por WhatsApp · Pagás por SINPE",
    heroVideoLabel: "Ver el reel en Instagram",
    heroVideoTitle: "Video de Emmanuel Agüero sobre automatización para negocios",
    problemsTitle: "¿Cuánto tiempo se te va en tareas que podrían hacerse solas?",
    problems: [
      {
        text: "Respondés lo mismo por WhatsApp todos los días.",
        message: "respondo lo mismo por WhatsApp todos los días",
      },
      {
        text: "Perdés clientes por no responder a tiempo.",
        message: "pierdo clientes por no responder a tiempo",
      },
      {
        text: "Llevás citas, pagos y seguimientos a mano.",
        message: "llevo citas, pagos y seguimientos a mano",
      },
      {
        text: "Pasás más tiempo administrando que creciendo.",
        message: "paso más tiempo administrando que creciendo",
      },
    ],
    problemsHint: "Tocá las que te pasan y tu mensaje se escribe solo.",
    messageLabel: "Tu mensaje",
    messageEmpty: "Aquí aparece tu mensaje de WhatsApp.",
    messageSend: "Enviar por WhatsApp",
    messageClear: "Borrar",
    demosTitle: "Lo que se puede automatizar",
    demosIntro: "Ejemplos ilustrativos, no son casos de clientes.",
    illustrative: "Ejemplo ilustrativo",
    pageLink: {
      clinicas: "Ver la página para clínicas",
      tiendas: "Ver la página para tiendas",
      servicios: "Ver la página para servicios",
    },
    demos: [
      {
        id: "clinicas" as const,
        name: "Clínica dental",
        problem: "Preguntan por WhatsApp si hay citas, a toda hora.",
        solution: "El asistente responde horarios y confirma la cita.",
      },
      {
        id: "tiendas" as const,
        name: "Tienda o boutique",
        problem: "Las mismas preguntas de tallas, precios y entregas.",
        solution: "Responde con el catálogo y anota a los interesados.",
      },
      {
        id: "servicios" as const,
        name: "Negocio de servicios",
        problem: "Citas que se olvidan y cotizaciones sin seguimiento.",
        solution: "Manda recordatorios y da seguimiento a cada cotización.",
      },
    ],
    aboutTitle: "Quién está detrás",
    bio: "Soy Emmanuel. Trabajo como ingeniero en una fintech y cofundé dos empresas de tecnología. Uso esa experiencia para quitarte trabajo repetitivo.",
    photoCaption: "Costa Rica · Ingeniero en Sistemas (UNA)",
    projectsTitle: "Proyectos reales",
    projects: [
      {
        name: "Studio Framezz",
        href: "https://studioframezz.com",
        role: "Cofundador",
        line: "Plataforma para vender fotos de eventos y deportes.",
        logo: "/images/framezz.png",
      },
      {
        name: "Snap Finance",
        href: "",
        role: "Ingeniero de software",
        line: "Fintech donde trabajo todos los días.",
        logo: "/images/snap-finance.webp",
      },
      {
        name: "Cavos",
        href: "https://cavos.xyz/",
        role: "Cofundador",
        line: "Wallets que se abren con Google o Apple.",
        logo: "/images/cavos.png",
      },
    ],
    packagesTitle: "Nuestros paquetes",
    packagesNote: "El precio depende del alcance. Te pasamos el detalle por WhatsApp.",
    includesLabel: "Qué incluye",
    excludesLabel: "No incluye",
    recommended: "Recomendado para empezar",
    undecided: {
      situation: "No sé por dónde empezar",
      body: "Hablemos 15 minutos, sin costo. Nos contás cómo trabajás y te decimos qué conviene automatizar primero.",
    },
    packages: [
      {
        id: "session" as const,
        situation: "Ya sé qué tarea me quita tiempo",
        name: "Sesión de automatización",
        format: "90 minutos · 7 días de dudas por WhatsApp",
        includes: [
          "Diagnóstico previo de tu negocio.",
          "Sesión guiada de 90 minutos para priorizar.",
          "Primera automatización en marcha, si el alcance lo permite.",
          `7 días de dudas por WhatsApp, ${SUPPORT_HOURS.es}.`,
          "Recomendaciones y próximos pasos.",
        ],
        excludes: "Varias automatizaciones listas y funcionando: eso es Implementación completa.",
        note: "El consumo de API y las licencias de herramientas van aparte.",
        cta: "Quiero automatizar mi negocio",
        message: "sessionPackage" as const,
        recommended: true,
      },
      {
        id: "setup" as const,
        situation: "Quiero varias cosas andando",
        name: "Implementación completa",
        format: "Implementación · entrega por etapas",
        includes: [
          "Varias automatizaciones listas y funcionando.",
          "Conexión con las herramientas que ya usás.",
          "Pruebas y ajustes antes de la entrega.",
        ],
        cta: "Quiero implementarlo completo",
        message: "setup" as const,
      },
      {
        id: "monthly" as const,
        situation: "Ya tengo algo y quiero mejorarlo",
        name: "Acompañamiento mensual",
        format: "Mensual · mejoras continuas",
        includes: [
          "Revisión y mejoras de lo que ya corre.",
          "Nuevas automatizaciones según prioridad.",
          "Soporte prioritario por WhatsApp.",
        ],
        cta: "Quiero acompañamiento",
        message: "monthly" as const,
      },
      {
        id: "discovery" as const,
        situation: "Tengo varias áreas y necesito un mapa",
        name: "Diagnóstico",
        format: "Mapa inicial · 1 sesión",
        includes: [
          "Mapa claro de qué automatizar primero.",
          "Prioridad de tareas según impacto.",
          "Resumen por escrito al cerrar.",
        ],
        cta: "Quiero un diagnóstico",
        message: "discovery" as const,
      },
    ],
    startTitle: "Cómo funciona",
    start: [
      {
        title: "Llamada de 15 minutos",
        body: "Nos contás cómo trabajás y te decimos qué se puede automatizar. No tiene costo.",
      },
      {
        title: "Sesión de 90 minutos",
        body: "Llegamos con el diagnóstico hecho y trabajamos juntos la primera automatización. Pagás por SINPE Móvil o transferencia.",
      },
      {
        title: "7 días de dudas",
        body: `Nos escribís por WhatsApp, ${SUPPORT_HOURS.es}.`,
      },
    ],
    callCta: "Agendar mi llamada de 15 min",
    callNote: "Sin costo. Se agenda por WhatsApp.",
    grokLine: "Por dentro usamos herramientas como Grok Bot, conectadas a las apps que ya tenés.",
    grokDisclaimer: "Contenido independiente, sin afiliación ni respaldo de Grok Bot.",
    faqTitle: "Preguntas frecuentes",
    finalKicker: "¿Arrancamos?",
    finalTitle: "Tu negocio no necesita más trabajo manual. Necesita mejores procesos.",
    finalBody: "Contanos cómo funciona y vemos qué podemos automatizar.",
  },
  en: {
    kicker: "Automation and artificial intelligence for businesses",
    subtitle: "Together we set up an assistant that answers, books, and follows up. You don't have to code anything.",
    primaryCta: "I want to automate my business",
    includedLink: "See what's included",
    discoverCta: "See what you can automate",
    support: "90-minute session · 7 days of WhatsApp follow-up · Pay by SINPE or bank transfer",
    heroVideoLabel: "Watch the reel on Instagram",
    heroVideoTitle: "Video of Emmanuel Agüero about business automation",
    problemsTitle: "How much of your time goes to tasks that could run on their own?",
    problems: [
      {
        text: "You answer the same things on WhatsApp every day.",
        message: "I answer the same things on WhatsApp every day",
      },
      {
        text: "You lose customers by not replying in time.",
        message: "I lose customers by not replying in time",
      },
      {
        text: "You handle appointments, payments, and follow-ups by hand.",
        message: "I handle appointments, payments, and follow-ups by hand",
      },
      {
        text: "You spend more time administering than growing.",
        message: "I spend more time administering than growing",
      },
    ],
    problemsHint: "Tap the ones that happen to you and your message writes itself.",
    messageLabel: "Your message",
    messageEmpty: "Your WhatsApp message shows up here.",
    messageSend: "Send on WhatsApp",
    messageClear: "Clear",
    demosTitle: "What can be automated",
    demosIntro: "Illustrative examples, not client cases.",
    illustrative: "Illustrative example",
    pageLink: {
      clinicas: "See the page for clinics",
      tiendas: "See the page for shops",
      servicios: "See the page for services",
    },
    demos: [
      {
        id: "clinicas" as const,
        name: "Dental clinic",
        problem: "People ask on WhatsApp, at any hour, whether there are appointments.",
        solution: "The assistant answers the hours and confirms the appointment.",
      },
      {
        id: "tiendas" as const,
        name: "Shop or boutique",
        problem: "The same questions about sizes, prices, and delivery.",
        solution: "It answers from the catalog and notes who is interested.",
      },
      {
        id: "servicios" as const,
        name: "Service business",
        problem: "Appointments get forgotten and quotes get no follow-up.",
        solution: "It sends reminders and follows up on each quote.",
      },
    ],
    aboutTitle: "Who's behind this",
    bio: "I'm Emmanuel. I work as an engineer at a fintech and co-founded two tech companies. I use that experience to take repetitive work off your plate.",
    photoCaption: "Costa Rica · Systems Engineer (UNA)",
    projectsTitle: "Real projects",
    projects: [
      {
        name: "Studio Framezz",
        href: "https://studioframezz.com",
        role: "Co-founder",
        line: "Platform to sell photos from events and sports.",
        logo: "/images/framezz.png",
      },
      {
        name: "Snap Finance",
        href: "",
        role: "Software engineer",
        line: "The fintech where I work every day.",
        logo: "/images/snap-finance.webp",
      },
      {
        name: "Cavos",
        href: "https://cavos.xyz/",
        role: "Co-founder",
        line: "Wallets that open with Google or Apple.",
        logo: "/images/cavos.png",
      },
    ],
    packagesTitle: "Our packages",
    packagesNote: "The price depends on the scope. We send you the details on WhatsApp.",
    includesLabel: "What's included",
    excludesLabel: "Not included",
    recommended: "Recommended to get started",
    undecided: {
      situation: "I don't know where to start",
      body: "Let's talk for 15 minutes, at no cost. You tell us how you work and we tell you what to automate first.",
    },
    packages: [
      {
        id: "session" as const,
        situation: "I know which task takes up my time",
        name: "Business Automation Session",
        format: "90 minutes · 7 days of WhatsApp follow-up",
        includes: [
          "A prior diagnosis of your business.",
          "A guided 90-minute session to prioritize.",
          "A first automation running, if the scope allows it.",
          `7 days of WhatsApp follow-up, ${SUPPORT_HOURS.en}.`,
          "Recommendations and next steps.",
        ],
        excludes: "The full implementation: that is Business Setup.",
        note: "API usage and tool licenses are separate.",
        cta: "I want to automate my business",
        message: "sessionPackage" as const,
        recommended: true,
      },
      {
        id: "setup" as const,
        situation: "I want several things running",
        name: "Business Setup",
        format: "Implementation · delivered in stages",
        includes: [
          "Several automations ready and working.",
          "Connected to the tools you already use.",
          "Testing and tweaks before delivery.",
        ],
        cta: "I want the full implementation",
        message: "setup" as const,
      },
      {
        id: "monthly" as const,
        situation: "I have something and want to improve it",
        name: "Monthly support",
        format: "Monthly · ongoing improvements",
        includes: [
          "Review and improvements to what already runs.",
          "New automations by priority.",
          "Priority WhatsApp support.",
        ],
        cta: "I want monthly support",
        message: "monthly" as const,
      },
      {
        id: "discovery" as const,
        situation: "I have several areas and need a map",
        name: "Discovery",
        format: "Diagnosis · 1 session",
        includes: [
          "A clear map of what to automate first.",
          "Task priority by impact.",
          "A written summary when we close.",
        ],
        cta: "I want a diagnosis",
        message: "discovery" as const,
      },
    ],
    startTitle: "How it works",
    start: [
      {
        title: "15-minute call",
        body: "You tell us how you work and we tell you what can be automated. It costs nothing.",
      },
      {
        title: "90-minute session",
        body: "We arrive with the diagnosis done and work on the first automation together. You pay by SINPE Móvil or bank transfer.",
      },
      {
        title: "7 days of follow-up",
        body: `You message us on WhatsApp, ${SUPPORT_HOURS.en}.`,
      },
    ],
    callCta: "Book my 15-min call",
    callNote: "At no cost. It is booked on WhatsApp.",
    grokLine: "Under the hood we use tools like Grok Bot, connected to the apps you already have.",
    grokDisclaimer: "Independent content, with no affiliation or endorsement from Grok Bot.",
    faqTitle: "Common questions",
    finalKicker: "Shall we start?",
    finalTitle: "Your business doesn't need more manual work. It needs better processes.",
    finalBody: "Tell us how it works and we'll see what we can automate.",
  },
} as const;

const faq = {
  es: [
    {
      question: "¿Necesito saber programar?",
      answer: "No. Si algo requiere apoyo técnico, te lo decimos antes.",
    },
    {
      question: "¿Sirve para cualquier negocio?",
      answer:
        "Sirve para negocios que repiten tareas todos los días: responder consultas, agendar, dar seguimiento u ordenar información. En la llamada de 15 minutos te decimos si tiene sentido para el tuyo.",
    },
    {
      question: "¿Qué herramientas usan?",
      answer:
        "Trabajamos principalmente con Grok Bot y lo conectamos a las apps que ya usás, como WhatsApp, Gmail, Google Drive o tu calendario. Las licencias o suscripciones van aparte y te avisamos antes.",
    },
    {
      question: "¿Cuánto tarda y qué me queda funcionando?",
      answer:
        "La sesión es de 90 minutos y salís con una primera automatización guiada, si el alcance lo permite. Una Implementación completa depende del alcance; te damos el tiempo en el diagnóstico.",
    },
    {
      question: "¿Qué tengo que traer?",
      answer:
        "Un ejemplo de tu proceso actual, las herramientas que usás con las cuentas abiertas y el principal problema. Nada de contraseñas.",
    },
    {
      question: "¿Qué pasa después de los 7 días?",
      answer:
        "Nada te amarra: la sesión se contrata sola. Si querés seguir, está el Acompañamiento mensual, o la Implementación completa.",
    },
    {
      question: "¿Cuánto cuesta?",
      answer:
        "Depende de cuántas tareas querás automatizar y con qué herramientas. Contanos eso por WhatsApp y te damos el precio exacto antes de empezar.",
    },
  ],
  en: [
    {
      question: "Do I need to know how to code?",
      answer: "No. If something needs technical support, we tell you beforehand.",
    },
    {
      question: "Does it work for any business?",
      answer:
        "It works for businesses that repeat tasks every day: answering inquiries, scheduling, following up, or organizing information. On the 15-minute call we tell you whether it makes sense for yours.",
    },
    {
      question: "What tools do you use?",
      answer:
        "We mainly work with Grok Bot and connect it to the apps you already use, such as WhatsApp, Gmail, Google Drive, or your calendar. Licenses or subscriptions are separate and we tell you beforehand.",
    },
    {
      question: "How long does it take, and what is left running?",
      answer:
        "The session is 90 minutes and you leave with a guided first automation, if the scope allows it. A Business Setup depends on the scope; we give you the timing in the diagnosis.",
    },
    {
      question: "What should I bring?",
      answer:
        "An example of your current process, the tools you use with the accounts open, and the main problem. No passwords.",
    },
    {
      question: "What happens after the 7 days?",
      answer:
        "Nothing ties you in: the session is booked on its own. If you want to continue, there is monthly support, or Business Setup for the full implementation.",
    },
    {
      question: "How much does it cost?",
      answer:
        "It depends on how many tasks you want to automate and with which tools. Tell us on WhatsApp and we give you the exact price before we start.",
    },
  ],
} as const;

export function landingCopy(lang: Lang) {
  return { ...copy[lang], faq: [...faq[lang]] };
}

export type LandingCopy = ReturnType<typeof landingCopy>;

export type NicheId = "clinicas" | "tiendas" | "servicios";

const niches = {
  es: {
    clinicas: {
      kicker: "Clínicas en Costa Rica",
      title: "Automatización de WhatsApp para clínicas en Costa Rica",
      description:
        "Te ayudamos a ordenar las consultas de citas por WhatsApp en clínicas de Costa Rica. Ejemplo ilustrativo.",
      metaTitle: "Automatización de WhatsApp para clínicas en Costa Rica",
      metaDescription:
        "Consultoría de inteligencia artificial para clínicas en Costa Rica. Un ejemplo ilustrativo de citas por WhatsApp.",
      h1: "Tu clínica puede responder las citas sin que vos estés en el chat.",
      problem: "Preguntan por WhatsApp si hay citas, a toda hora.",
      solution: "El asistente responde horarios y confirma la cita.",
    },
    tiendas: {
      kicker: "Tiendas en Costa Rica",
      title: "Automatización de WhatsApp para tiendas en Costa Rica",
      description: "Te ayudamos a atender preguntas de productos, tallas y entregas en tiendas de Costa Rica.",
      metaTitle: "Automatización de WhatsApp para tiendas en Costa Rica",
      metaDescription:
        "Implementación de IA para tiendas y pymes en Costa Rica. Un ejemplo ilustrativo de preguntas frecuentes.",
      h1: "Tu tienda puede contestar lo repetido y anotar a quien pregunta.",
      problem: "Las mismas preguntas de tallas, precios y entregas.",
      solution: "Responde con el catálogo y anota a los interesados.",
    },
    servicios: {
      kicker: "Negocios de servicios en Costa Rica",
      title: "Automatización para negocios de servicios en Costa Rica",
      description: "Te ayudamos con recordatorios y seguimiento de cotizaciones en negocios de servicios.",
      metaTitle: "Automatización para negocios de servicios en Costa Rica",
      metaDescription:
        "Consultoría de automatización para negocios de servicios en Costa Rica. Un ejemplo ilustrativo de citas y cotizaciones.",
      h1: "Tu negocio de servicios puede recordar citas y dar seguimiento.",
      problem: "Citas que se olvidan y cotizaciones sin seguimiento.",
      solution: "Manda recordatorios y da seguimiento a cada cotización.",
    },
  },
  en: {
    clinicas: {
      kicker: "Clinics in Costa Rica",
      title: "WhatsApp automation for clinics in Costa Rica",
      description: "We help clinics in Costa Rica handle appointment questions on WhatsApp. An illustrative example.",
      metaTitle: "WhatsApp automation for clinics in Costa Rica",
      metaDescription: "AI consulting for clinics in Costa Rica. An illustrative example of appointments on WhatsApp.",
      h1: "Your clinic can answer appointment questions without you staying in the chat.",
      problem: "People ask on WhatsApp, at any hour, whether there are appointments.",
      solution: "The assistant answers the hours and confirms the appointment.",
    },
    tiendas: {
      kicker: "Shops in Costa Rica",
      title: "WhatsApp automation for shops in Costa Rica",
      description: "We help shops in Costa Rica handle questions about products, sizes, and delivery.",
      metaTitle: "WhatsApp automation for shops in Costa Rica",
      metaDescription: "AI implementation for shops in Costa Rica. An illustrative example of frequent questions.",
      h1: "Your shop can answer what repeats and note who is asking.",
      problem: "The same questions about sizes, prices, and delivery.",
      solution: "It answers from the catalog and notes who is interested.",
    },
    servicios: {
      kicker: "Service businesses in Costa Rica",
      title: "Automation for service businesses in Costa Rica",
      description: "We help service businesses with reminders and quote follow-up.",
      metaTitle: "Automation for service businesses in Costa Rica",
      metaDescription: "Automation consulting for service businesses in Costa Rica. An illustrative example.",
      h1: "Your service business can remember appointments and follow up.",
      problem: "Appointments get forgotten and quotes get no follow-up.",
      solution: "It sends reminders and follows up on each quote.",
    },
  },
} as const;

export function nicheCopy(lang: Lang, id: NicheId) {
  return niches[lang][id];
}

export const NICHE_IDS: NicheId[] = ["clinicas", "tiendas", "servicios"];
