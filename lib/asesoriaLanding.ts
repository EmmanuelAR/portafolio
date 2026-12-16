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
  | "session"
  | "sessionPackage"
  | "setup"
  | "monthly"
  | "exploratory"
  | "book"
  | "clinicas"
  | "tiendas"
  | "servicios";

/** General CTAs only. Package-card messages stay on their own text. */
const GENERAL_WHATSAPP_KEYS = new Set<MessageKey>([
  "hero",
  "session",
  "exploratory",
  "clinicas",
  "tiendas",
  "servicios",
]);

export function isGeneralMessage(key: MessageKey): boolean {
  return GENERAL_WHATSAPP_KEYS.has(key);
}

export const INSTAGRAM_WHATSAPP = {
  es: "Hola Emmanuel, vi tu contenido en Instagram y quiero que revisés mi negocio para ver qué le automatizarías.",
  en: "Hi Emmanuel, I saw your content on Instagram and I want you to review my business to see what you would automate for it.",
} as const;

const MESSAGES: Record<Lang, Record<MessageKey, string>> = {
  es: {
    hero: "Hola Emmanuel, quiero automatizar mi negocio. Tengo un negocio de ___ y mi principal problema es ___.",
    discovery: "Hola, me interesa el paquete Discovery. Quiero saber qué puedo automatizar en mi negocio.",
    session: "Hola, quiero información sobre la Automation Session.",
    sessionPackage: "Hola, me interesa la Business Automation Session. Quiero automatizar una tarea de mi negocio.",
    setup: "Hola, me interesa el Business Setup. Quiero implementar automatizaciones en mi negocio.",
    monthly: "Hola, me interesa el Acompañamiento mensual. Quiero seguir mejorando las automatizaciones de mi negocio.",
    exploratory:
      "Hola Emmanuel, quiero agendar una llamada exploratoria de 15 minutos. Mi negocio es: ___ y lo que más me quita tiempo es: ___",
    book: "Hola Emmanuel, quiero agendar mi sesión. Tengo un negocio de ___ y mi principal problema es ___.",
    clinicas:
      "Hola Emmanuel, quiero automatizar mi negocio. Tengo una clínica en Costa Rica y mi principal problema es ___.",
    tiendas:
      "Hola Emmanuel, quiero automatizar mi negocio. Tengo una tienda en Costa Rica y mi principal problema es ___.",
    servicios:
      "Hola Emmanuel, quiero automatizar mi negocio. Tengo un negocio de servicios en Costa Rica y mi principal problema es ___.",
  },
  en: {
    hero: "Hi Emmanuel, I want to automate my business. I have a ___ business and my main problem is ___.",
    discovery: "Hi, I'm interested in the Discovery package. I want to know what I can automate in my business.",
    session: "Hi, I want information about the Automation Session.",
    sessionPackage: "Hi, I'm interested in the Business Automation Session. I want to automate a task in my business.",
    setup: "Hi, I'm interested in Business Setup. I want to implement automations in my business.",
    monthly: "Hi, I'm interested in the monthly accompaniment. I want to keep improving my business's automations.",
    exploratory:
      "Hi Emmanuel, I want to book a 15-minute exploratory call. My business is: ___ and what takes most of my time is: ___",
    book: "Hi Emmanuel, I want to book my session. I have a ___ business and my main problem is ___.",
    clinicas:
      "Hi Emmanuel, I want to automate my business. I have a clinic in Costa Rica and my main problem is ___.",
    tiendas:
      "Hi Emmanuel, I want to automate my business. I have a shop in Costa Rica and my main problem is ___.",
    servicios:
      "Hi Emmanuel, I want to automate my business. I have a service business in Costa Rica and my main problem is ___.",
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
  es: "Menos tareas repetitivas. Más tiempo para hacer crecer tu negocio.",
  en: "Fewer repetitive tasks. More time to grow your business.",
} as const;

const copy = {
  es: {
    kicker: "Automatización e inteligencia artificial para negocios",
    subtitle: "Automatizamos mensajes, seguimiento y tareas repetitivas con IA. Sin que tengás que programar.",
    primaryCta: "Quiero automatizar mi negocio",
    includedLink: "Ver qué incluye la asesoría",
    discoverCta: "Descubrí qué podés automatizar",
    support: "Asesoría personalizada · Implementación guiada · 7 días de acompañamiento",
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
    problemsClose: "Si te identificás con alguna, esta asesoría es para vos.",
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
    aboutLead: "Detrás de cada automatización hay alguien que entiende la tecnología y los negocios.",
    bio: "Soy Emmanuel Agüero, ingeniero en Sistemas (UNA) y desarrollador.",
    photoChip: "Costa Rica · Ingeniero en Sistemas (UNA)",
    quote: "Mi objetivo es ayudarte a mejorar los procesos de tu negocio con soluciones que realmente aporten valor.",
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
        role: "SDE III",
        line: "Software Development Engineer III.",
        logo: "/images/snap-finance.webp",
      },
      {
        name: "Cavos",
        href: "https://cavos.xyz/",
        role: "Cofundador",
        line: "Producto y tecnología desde el día uno.",
        logo: "/images/cavos.png",
      },
    ],
    packagesTitle: "Nuestros paquetes",
    packagesNote: "El precio depende del alcance. Te pasamos el detalle por WhatsApp.",
    packagesHint: "¿No sabés cuál? Empezá por Discovery →",
    forWhomLabel: "Para quién es",
    includesLabel: "Qué incluye",
    recommended: "Recomendado para empezar",
    packages: [
      {
        id: "discovery" as const,
        name: "Discovery",
        forWhom: "Para negocios que todavía no saben qué automatizar y quieren un mapa claro antes de arrancar.",
        // TODO: revisar formato y bullets de Discovery
        format: "Diagnóstico · 1 sesión",
        includes: [
          "Mapa claro de qué automatizar primero.",
          "Prioridad de tareas según impacto.",
          "Recomendación de paquete siguiente.",
          "Resumen por escrito al cerrar.",
        ],
        cta: "Quiero un diagnóstico",
        message: "discovery" as const,
      },
      {
        id: "session" as const,
        name: "Business Automation Session",
        forWhom:
          "Para negocios que ya tienen una tarea que les quita tiempo y quieren salir de la sesión con algo andando, si el alcance lo permite.",
        // TODO: revisar formato y bullets de Business Automation Session
        format: "90 minutos · 7 días de soporte",
        includes: [
          "Diagnóstico previo de tu negocio.",
          "Sesión guiada de 90 minutos.",
          "Primera automatización en marcha, si el alcance lo permite.",
          "7 días de dudas por WhatsApp.",
        ],
        cta: "Quiero automatizar mi negocio",
        message: "sessionPackage" as const,
        recommended: true,
      },
      {
        id: "setup" as const,
        name: "Business Setup",
        forWhom: "Para negocios que quieren que les dejemos varias automatizaciones implementadas y funcionando.",
        // TODO: revisar formato y bullets de Business Setup
        format: "Implementación · entrega por etapas",
        includes: [
          "Varias automatizaciones listas y funcionando.",
          "Conexión con las herramientas que ya usás.",
          "Pruebas y ajustes antes de la entrega.",
          "Documentación breve de lo implementado.",
        ],
        cta: "Quiero implementarlo completo",
        message: "setup" as const,
      },
      {
        id: "monthly" as const,
        name: "Acompañamiento mensual",
        forWhom: "Para negocios que ya automatizaron algo y quieren seguir mejorando con nuestro apoyo cada mes.",
        // TODO: revisar formato y bullets de Acompañamiento mensual
        format: "Mensual · mejoras continuas",
        includes: [
          "Revisión y mejoras de lo que ya corre.",
          "Nuevas automatizaciones según prioridad.",
          "Soporte prioritario por WhatsApp.",
          "Check-in mensual de resultados.",
        ],
        cta: "Quiero acompañamiento",
        message: "monthly" as const,
      },
    ],
    sessionTitle: "La Business Automation Session",
    sessionIntro: "Nuestro paquete recomendado para empezar.",
    includesHeading: "Incluye",
    excludesHeading: "No incluye",
    includes: [
      "Diagnóstico previo de tu negocio.",
      "Sesión de 90 minutos para priorizar.",
      "Primera automatización guiada, si el alcance lo permite.",
      `7 días de acompañamiento por WhatsApp, ${SUPPORT_HOURS.es}.`,
      "Recomendaciones y próximos pasos.",
    ],
    excludes: ["La implementación completa: eso es el Business Setup."],
    sessionNote: "El consumo de API y las licencias de herramientas van aparte.",
    startTitle: "Cómo empezar",
    start: [
      { title: "Escribinos", body: "Por WhatsApp, contanos de tu negocio." },
      {
        title: "Pago y diagnóstico",
        body: "El pago es por SINPE Móvil o transferencia bancaria. Te pasamos los detalles y el diagnóstico por WhatsApp.",
      },
      { title: "Sesión de 90 minutos", body: "Priorizamos y trabajamos la primera automatización." },
      { title: "7 días de acompañamiento", body: `Por WhatsApp, ${SUPPORT_HOURS.es}.` },
    ],
    startPrompt: "¿Todavía no sabés qué paquete te conviene?",
    startCall: "Agendemos una llamada exploratoria de 15 minutos, sin costo, por WhatsApp.",
    exploratoryCta: "Agendar llamada exploratoria · 15 min",
    exploratoryNote: "Sin costo. Se agenda por WhatsApp.",
    grokTitle: "Una de nuestras herramientas: Grok Bot",
    grokBody: "Lo dejamos listo para que trabaje por vos.",
    grokPoints: [
      "Responde mensajes por vos a cualquier hora.",
      "Manda recordatorios.",
      "Hace las tareas repetidas.",
    ],
    grokDisclaimer: "Contenido independiente, sin afiliación ni respaldo de Grok Bot.",
    faqTitle: "Preguntas frecuentes",
    finalKicker: "¿Arrancamos?",
    finalTitle: "Tu negocio no necesita más trabajo manual. Necesita mejores procesos.",
    finalBody: "Contanos cómo funciona y vemos qué podemos automatizar.",
  },
  en: {
    kicker: "Automation and artificial intelligence for businesses",
    subtitle: "We automate messages, follow-up, and repetitive tasks with AI. Without you having to code.",
    primaryCta: "I want to automate my business",
    includedLink: "See what's included",
    discoverCta: "See what you can automate",
    support: "Personal advisory · Guided implementation · 7 days of accompaniment",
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
    problemsClose: "If you recognize any of these, this advisory is for you.",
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
    aboutLead: "Behind every automation is someone who understands the technology and the business.",
    bio: "I'm Emmanuel Agüero, a systems engineer (UNA) and a developer.",
    photoChip: "Costa Rica · Systems Engineer (UNA)",
    quote: "My goal is to help you improve your business processes with solutions that actually add value.",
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
        role: "SDE III",
        line: "Software Development Engineer III.",
        logo: "/images/snap-finance.webp",
      },
      {
        name: "Cavos",
        href: "https://cavos.xyz/",
        role: "Co-founder",
        line: "Product and technology from day one.",
        logo: "/images/cavos.png",
      },
    ],
    packagesTitle: "Our packages",
    packagesNote: "The price depends on the scope. We send you the details on WhatsApp.",
    packagesHint: "Not sure which one? Start with Discovery →",
    forWhomLabel: "Who it's for",
    includesLabel: "What's included",
    recommended: "Recommended to get started",
    packages: [
      {
        id: "discovery" as const,
        name: "Discovery",
        forWhom: "For businesses that still don't know what to automate and want a clear map before starting.",
        // TODO: review Discovery format and bullets
        format: "Diagnosis · 1 session",
        includes: [
          "A clear map of what to automate first.",
          "Task priority by impact.",
          "Recommendation for the next package.",
          "A written summary when we close.",
        ],
        cta: "I want a diagnosis",
        message: "discovery" as const,
      },
      {
        id: "session" as const,
        name: "Business Automation Session",
        forWhom:
          "For businesses that already have a task that takes up their time and want to leave the session with something running, if the scope allows it.",
        // TODO: review Business Automation Session format and bullets
        format: "90 minutes · 7 days of support",
        includes: [
          "A prior diagnosis of your business.",
          "A guided 90-minute session.",
          "A first automation running, if the scope allows it.",
          "7 days of WhatsApp support.",
        ],
        cta: "I want to automate my business",
        message: "sessionPackage" as const,
        recommended: true,
      },
      {
        id: "setup" as const,
        name: "Business Setup",
        forWhom: "For businesses that want us to leave several automations implemented and working.",
        // TODO: review Business Setup format and bullets
        format: "Implementation · delivered in stages",
        includes: [
          "Several automations ready and working.",
          "Connected to the tools you already use.",
          "Testing and tweaks before delivery.",
          "A short write-up of what was built.",
        ],
        cta: "I want the full implementation",
        message: "setup" as const,
      },
      {
        id: "monthly" as const,
        name: "Monthly accompaniment",
        forWhom:
          "For businesses that already automated something and want to keep improving with our support each month.",
        // TODO: review Monthly accompaniment format and bullets
        format: "Monthly · ongoing improvements",
        includes: [
          "Review and improvements to what already runs.",
          "New automations by priority.",
          "Priority WhatsApp support.",
          "A monthly results check-in.",
        ],
        cta: "I want accompaniment",
        message: "monthly" as const,
      },
    ],
    sessionTitle: "The Business Automation Session",
    sessionIntro: "Our recommended package to start.",
    includesHeading: "Includes",
    excludesHeading: "Does not include",
    includes: [
      "A prior diagnosis of your business.",
      "A 90-minute session to prioritize.",
      "A guided first automation, if the scope allows it.",
      `7 days of WhatsApp accompaniment, ${SUPPORT_HOURS.en}.`,
      "Recommendations and next steps.",
    ],
    excludes: ["The full implementation: that is Business Setup."],
    sessionNote: "API usage and tool licenses are separate.",
    startTitle: "How to start",
    start: [
      { title: "Write to us", body: "On WhatsApp, tell us about your business." },
      {
        title: "Payment and diagnosis",
        body: "Payment is by SINPE Móvil or bank transfer. We send you the details and the diagnosis on WhatsApp.",
      },
      { title: "90-minute session", body: "We prioritize and work on the first automation." },
      { title: "7 days of accompaniment", body: `On WhatsApp, ${SUPPORT_HOURS.en}.` },
    ],
    startPrompt: "Not sure which package fits yet?",
    startCall: "Let's book a 15-minute exploratory call, at no cost, on WhatsApp.",
    exploratoryCta: "Book an exploratory call · 15 min",
    exploratoryNote: "At no cost. It is booked on WhatsApp.",
    grokTitle: "One of our tools: Grok Bot",
    grokBody: "We set it up so it works for you.",
    grokPoints: [
      "Answers messages for you at any hour.",
      "Sends reminders.",
      "Does the repetitive tasks.",
    ],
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
      question: "¿Qué herramientas usan?",
      answer:
        "Trabajamos principalmente con Grok Bot y lo conectamos a las apps que ya usás, como WhatsApp, Gmail, Google Drive o tu calendario. Las licencias o suscripciones van aparte.",
    },
    {
      question: "¿Sirve para cualquier negocio?",
      answer:
        "Sirve para negocios que repiten tareas todos los días: responder consultas, agendar, dar seguimiento u ordenar información. En la llamada de 15 minutos te decimos si tiene sentido para el tuyo.",
    },
    {
      question: "¿Me van a dejar algo funcionando?",
      answer: "Sí, una primera automatización guiada, si el alcance lo permite.",
    },
    {
      question: "¿Hay costos adicionales?",
      answer: "Licencias o suscripciones externas van aparte. Te avisamos antes.",
    },
    {
      question: "¿Qué tengo que traer?",
      answer:
        "Un ejemplo de tu proceso actual, las herramientas que usás con las cuentas abiertas y el principal problema. Nada de contraseñas.",
    },
    {
      question: "¿Puedo contratar solo una sesión?",
      answer: "Sí. La Business Automation Session se contrata sola.",
    },
    {
      question: "¿Qué pasa después de los 7 días?",
      answer: "Podés seguir con el Acompañamiento mensual, o con Business Setup si querés la implementación completa.",
    },
    {
      question: "¿Puedo contratar soporte mensual?",
      answer: "Sí, con el Acompañamiento mensual. Te pasamos el detalle por WhatsApp.",
    },
    {
      question: "¿Cuánto tarda una implementación?",
      answer:
        "La sesión es de 90 minutos y salís con una primera automatización guiada, si el alcance lo permite. Un Business Setup depende del alcance; te damos el tiempo en el diagnóstico.",
    },
    {
      question: "¿Cuánto cuesta?",
      answer: "Escribinos por WhatsApp y te pasamos el detalle según tu negocio.",
    },
  ],
  en: [
    {
      question: "Do I need to know how to code?",
      answer: "No. If something needs technical support, we tell you beforehand.",
    },
    {
      question: "What tools do you use?",
      answer:
        "We mainly work with Grok Bot and connect it to the apps you already use, such as WhatsApp, Gmail, Google Drive, or your calendar. Licenses or subscriptions are separate.",
    },
    {
      question: "Does it work for any business?",
      answer:
        "It works for businesses that repeat tasks every day: answering inquiries, scheduling, following up, or organizing information. On the 15-minute call we tell you whether it makes sense for yours.",
    },
    {
      question: "Will you leave something running?",
      answer: "Yes, a guided first automation, if the scope allows it.",
    },
    {
      question: "Are there extra costs?",
      answer: "External licenses or subscriptions are separate. We tell you beforehand.",
    },
    {
      question: "What should I bring?",
      answer:
        "An example of your current process, the tools you use with the accounts open, and the main problem. No passwords.",
    },
    {
      question: "Can I book just one session?",
      answer: "Yes. The Business Automation Session is booked on its own.",
    },
    {
      question: "What happens after the 7 days?",
      answer:
        "You can continue with the monthly accompaniment, or with Business Setup if you want the full implementation.",
    },
    {
      question: "Can I get monthly support?",
      answer: "Yes, with the monthly accompaniment. We send you the details on WhatsApp.",
    },
    {
      question: "How long does an implementation take?",
      answer:
        "The session is 90 minutes and you leave with a guided first automation, if the scope allows it. A Business Setup depends on the scope; we give you the timing in the diagnosis.",
    },
    {
      question: "How much does it cost?",
      answer: "Write to us on WhatsApp and we'll send the details for your business.",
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
