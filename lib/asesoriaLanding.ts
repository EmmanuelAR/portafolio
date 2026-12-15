import type { Lang } from "./i18n";

/** Swap this file when a new talk photo is ready. Width and height match the optimized asset. */
export const EMMANUEL_PHOTO = {
  src: "/asesorias/emmanuel-charla.webp",
  alt: "Emmanuel Agüero dando una charla",
  width: 1200,
  height: 1116,
} as const;

/**
 * Instagram post or reel for the hero. Empty until the URL arrives.
 * While it is empty the hero shows the talk photo instead of a broken video.
 */
export const HERO_VIDEO_URL = "";

/** Empty until each example has a real Grok Bot recording or screenshot sequence. */
export const DEMO_MEDIA_SRC = {
  clinicas: "",
  tiendas: "",
  servicios: "",
} as const;

/**
 * Public URL of the diagnostic form. Empty until the form exists.
 * The page does not link it; the diagnosis is sent on WhatsApp.
 */
export const DIAGNOSTIC_FORM_URL = "";

/** Cases stay hidden until Wilson Barbershop and Cerebox authorize publication. */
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
  | "setup"
  | "monthly"
  | "exploratory"
  | "book"
  | "clinicas"
  | "tiendas"
  | "servicios";

const MESSAGES: Record<Lang, Record<MessageKey, string>> = {
  es: {
    hero: "Hola Emmanuel, quiero automatizar mi negocio. Tengo un negocio de ___ y mi principal problema es ___.",
    discovery: "Hola, me interesa el diagnóstico Discovery.",
    session: "Hola, quiero información sobre la Automation Session.",
    setup: "Hola, me interesa implementar automatizaciones en mi negocio.",
    monthly: "Hola, quiero conocer más sobre el acompañamiento mensual.",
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
    discovery: "Hi, I'm interested in the Discovery diagnosis.",
    session: "Hi, I want information about the Automation Session.",
    setup: "Hi, I'm interested in implementing automations in my business.",
    monthly: "Hi, I want to know more about the monthly accompaniment.",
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
    sections: {
      hero: "Hero",
      problems: "Problemas",
      demos: "Demos",
      calculator: "Calculadora",
      about: "Sobre mí",
      packages: "Paquetes",
      how: "Cómo funciona",
      faq: "Preguntas",
      final: "Siguiente paso",
    },
    subtitle:
      "Automatizá tareas repetitivas, mejorá la atención a tus clientes y recuperá tiempo para hacer crecer tu negocio. Te ayudamos a identificar e implementar soluciones de inteligencia artificial adaptadas a tu empresa, sin necesidad de saber programar.",
    primaryCta: "Quiero automatizar mi negocio",
    includedLink: "Ver qué incluye la asesoría",
    discoverCta: "Descubrí qué podés automatizar",
    support: "Asesoría personalizada · Implementación guiada · 7 días de acompañamiento",
    heroVideoLabel: "Ver el video en Instagram",
    sequencePending: "Secuencia por grabar. Todavía no hay capturas reales.",
    illustrative: "Ejemplo ilustrativo",
    problemsTitle: "¿Cuánto tiempo de tu día se va en tareas que podrían hacerse solas?",
    problems: [
      "Respondés las mismas preguntas por WhatsApp todos los días.",
      "Perdés potenciales clientes por no responder a tiempo.",
      "Tenés que recordar citas, pagos, pedidos o seguimientos manualmente.",
      "Pasás más tiempo administrando tu negocio que haciéndolo crecer.",
      "Sabés que la IA puede ayudarte, pero no sabés por dónde empezar.",
    ],
    problemsClose: "Si te identificás con alguna de estas situaciones, esta asesoría es para vos.",
    demosTitle: "Descubrí lo que la inteligencia artificial puede hacer por tu negocio.",
    reelLabel: "Ver el reel en Instagram",
    labels: {
      problem: "Problema",
      steps: "Qué pasa paso a paso",
      expected: "Resultado esperado",
      needs: "Qué necesita",
    },
    pageLink: {
      clinicas: "Ver la página para clínicas en Costa Rica",
      tiendas: "Ver la página para tiendas en Costa Rica",
      servicios: "Ver la página para negocios de servicios en Costa Rica",
    },
    demos: [
      {
        id: "clinicas" as const,
        name: "Clínica dental",
        problem:
          "Un cliente pregunta por WhatsApp si hay citas y la respuesta espera a que alguien esté libre.",
        steps: [
          "El asistente responde los horarios según las reglas del negocio.",
          "El cliente elige un espacio.",
          "Recibe una confirmación o las instrucciones.",
        ],
        expected:
          "La consulta de citas sigue las reglas del negocio. Una persona entra cuando la regla lo pide.",
        needs: "Las reglas de horarios y qué debe confirmar una persona.",
        chat: [
          ["Cliente", "Hola, ¿hay citas mañana?"],
          ["Asistente", "Mañana hay espacio a las 10 y a las 3. ¿Cuál te sirve?"],
          ["Cliente", "A las 10."],
          ["Asistente", "Queda anotada. Te escribimos si hay un cambio."],
        ],
      },
      {
        id: "tiendas" as const,
        name: "Tienda o boutique",
        problem: "Se repiten preguntas de productos, tallas, disponibilidad y entregas.",
        steps: [
          "El asistente contesta lo que ya está definido.",
          "Guarda los datos de quien está interesado.",
          "Pasa la conversación a una persona cuando hace falta.",
        ],
        expected:
          "Las preguntas repetidas siguen un mismo camino y una persona entra solo cuando hace falta.",
        needs: "La información de productos que ya usan y la regla de cuándo pasa a una persona.",
        chat: [] as [string, string][],
      },
      {
        id: "servicios" as const,
        name: "Negocio de servicios",
        problem: "Las citas, el seguimiento de una cotización y las consultas viven en chats sueltos.",
        steps: [
          "Sale un recordatorio de la cita.",
          "Hay un seguimiento después de la cotización.",
          "Las consultas se clasifican.",
        ],
        expected: "Esos tres pasos dejan de depender de la memoria.",
        needs: "Cómo agendan hoy y qué consultas quieren separar.",
        chat: [] as [string, string][],
      },
    ],
    calculatorTitle: "Estimá el valor del tiempo que podrías recuperar",
    calculatorNote:
      "Estimación ilustrativa del valor del tiempo recuperado. El resultado real depende del proceso, la calidad de la implementación y los costos de herramientas.",
    fields: {
      dailyHours: "Horas diarias en tareas repetitivas",
      daysPerMonth: "Días trabajados al mes",
      hourlyValue: "Valor estimado de una hora",
      recoverablePercent: "Porcentaje que se puede recuperar",
    },
    outputs: {
      hours: "Horas recuperadas al mes",
      month: "Valor estimado al mes",
      year: "Proyección al año",
    },
    placeholder: "—",
    aboutTitle: "Quién está detrás",
    aboutLead: "Detrás de cada automatización hay alguien que entiende la tecnología y los negocios.",
    bio: "Soy Emmanuel, desarrollador y emprendedor. Me gusta construir soluciones tecnológicas que resuelvan problemas reales. Soy ingeniero en Sistemas de la Universidad Nacional.",
    quote:
      "Mi objetivo no es recomendarte herramientas por moda. Es ayudarte a identificar qué procesos de tu negocio pueden mejorar y cómo implementar soluciones tecnológicas que realmente aporten valor.",
    projectsTitle: "Proyectos en los que participé",
    projects: [
      {
        name: "Studio Framezz",
        href: "https://studioframezz.com",
        problem: "En un evento deportivo cuesta encontrar las fotos de cada persona.",
        contribution: "Construí Studio Framezz, un proyecto de fotografía de eventos deportivos.",
      },
      {
        name: "Cavos",
        href: "https://cavos.xyz/",
        problem: "Abrir una wallet no debería empezar por una frase semilla.",
        contribution:
          "Cofundé Cavos para que una app pueda abrir una wallet con una cuenta de Google o Apple.",
      },
      {
        name: "Lumos",
        href: "",
        problem: "Quien maneja liquidez necesita ver una estimación antes de mover una posición.",
        contribution: "Construí Lumos, un gestor de liquidez para estimaciones y simulaciones.",
      },
      {
        name: "Go Stark Me",
        href: "",
        problem: "Recaudar en Starknet no debería exigir una clase de wallets.",
        contribution: "Construí Go Stark Me para recaudar sin esa clase.",
      },
    ],
    casesTitle: "Resultados que van más allá de la tecnología.",
    packagesTitle: "Elegí cómo empezar",
    recommended: "Recomendado",
    bookCta: "Agendá tu sesión",
    reserveTitle: "Cómo reservás",
    reserve: [
      "Escribís por WhatsApp con el tipo de negocio y el problema.",
      "Te respondemos con el proceso y la forma de pago.",
      "Preparás la sesión con un diagnóstico previo. El diagnóstico se envía por WhatsApp.",
    ],
    includesTitle: "Qué incluye y qué no incluye",
    includesHeading: "Qué incluye",
    excludesHeading: "Qué no incluye",
    includes: [
      "Diagnóstico previo.",
      "Sesión de 90 minutos.",
      "Priorización de oportunidades.",
      "Implementación guiada de una primera automatización si el alcance y las herramientas lo permiten.",
      "Recomendaciones y próximos pasos.",
      `7 días de acompañamiento por WhatsApp ${SUPPORT_HOURS.es}, con el alcance que se acuerde.`,
    ],
    excludes: [
      "Licencias, suscripciones de terceros y consumo de API, salvo que se indique.",
      "La implementación técnica completa. Eso es Business Setup y se cotiza aparte.",
      "Un alcance distinto del que se acuerde.",
    ],
    fitTitle: "Qué negocios encajan",
    fit: "No necesariamente cualquiera. Primero revisamos el proceso y te decimos si tiene sentido.",
    prepareTitle: "Qué preparar",
    prepare: "Un ejemplo del proceso actual, las herramientas que usás y el principal problema.",
    packages: [
      {
        id: "discovery" as const,
        name: "Discovery",
        message: "discovery" as const,
        items: [
          "Diagnóstico inicial.",
          "Oportunidades.",
          "Recomendaciones de herramientas.",
          "Priorización y plan de acción.",
        ],
      },
      {
        id: "session" as const,
        name: "Business Automation Session",
        message: "session" as const,
        recommended: true,
        items: [
          "Diagnóstico previo.",
          "Sesión personalizada de 90 minutos.",
          "Priorización de oportunidades.",
          "Implementación guiada de una primera automatización si el alcance y las herramientas lo permiten.",
          "Recomendaciones y próximos pasos.",
          `7 días de acompañamiento por WhatsApp ${SUPPORT_HOURS.es}.`,
        ],
      },
      {
        id: "setup" as const,
        name: "Business Setup",
        message: "setup" as const,
        items: [
          "Análisis de procesos.",
          "Diseño, configuración e implementación acordadas.",
          "Pruebas, capacitación básica, documentación y entrega.",
          "El alcance depende de la complejidad.",
        ],
      },
      {
        id: "monthly" as const,
        name: "Acompañamiento mensual",
        message: "monthly" as const,
        items: [
          "Optimización continua.",
          "Soporte según el alcance.",
          "Recomendaciones y seguimiento.",
        ],
      },
    ],
    howTitle: "Cómo funciona",
    howNote: "El alcance depende del paquete.",
    steps: [
      "Analizamos tu negocio.",
      "Diseñamos una solución.",
      "Implementamos y optimizamos.",
    ],
    exploratoryLead: "Si no sabés por dónde empezar,",
    exploratoryLink: "agendá una llamada de 15 minutos",
    exploratoryTail: "sin costo.",
    exploratoryDetail:
      "El objetivo es revisar tu caso y decirte si la sesión tiene sentido. Dura 15 minutos, por WhatsApp o llamada.",
    exploratoryCta: "Agendar una llamada exploratoria",
    faqTitle: "Preguntas frecuentes",
    finalTitle: "Tu negocio no necesita más trabajo manual. Necesita mejores procesos.",
    finalBody: "Contanos cómo funciona tu negocio y descubramos qué podemos automatizar.",
  },
  en: {
    kicker: "Automation and artificial intelligence for businesses",
    sections: {
      hero: "Hero",
      problems: "Problems",
      demos: "Demos",
      calculator: "Calculator",
      about: "About me",
      packages: "Packages",
      how: "How it works",
      faq: "Questions",
      final: "Next step",
    },
    subtitle:
      "Automate repetitive tasks, improve how you look after your customers, and get time back to grow your business. We help you identify and implement artificial-intelligence solutions adapted to your company, without needing to know how to code.",
    primaryCta: "I want to automate my business",
    includedLink: "See what's included in the advisory",
    discoverCta: "Discover what you can automate",
    support: "Personal advisory · Guided implementation · 7 days of accompaniment",
    heroVideoLabel: "Watch the video on Instagram",
    sequencePending: "Sequence to be recorded. There are no real captures yet.",
    illustrative: "Illustrative example",
    problemsTitle: "How much of your day goes to tasks that could run on their own?",
    problems: [
      "You answer the same questions on WhatsApp every day.",
      "You lose potential customers by not replying in time.",
      "You have to remember appointments, payments, orders, or follow-ups by hand.",
      "You spend more time administering your business than growing it.",
      "You know AI can help, but you don't know where to start.",
    ],
    problemsClose: "If you recognize any of these situations, this advisory is for you.",
    demosTitle: "See what artificial intelligence can do for your business.",
    reelLabel: "Watch the reel on Instagram",
    labels: {
      problem: "Problem",
      steps: "What happens step by step",
      expected: "Expected result",
      needs: "What it needs",
    },
    pageLink: {
      clinicas: "See the page for clinics in Costa Rica",
      tiendas: "See the page for shops in Costa Rica",
      servicios: "See the page for service businesses in Costa Rica",
    },
    demos: [
      {
        id: "clinicas" as const,
        name: "Dental clinic",
        problem: "A customer asks on WhatsApp whether there are appointments, and the answer waits until someone is free.",
        steps: [
          "The assistant answers the hours according to the business rules.",
          "The customer picks a slot.",
          "They receive a confirmation or the instructions.",
        ],
        expected:
          "The appointment question follows the rules you define. A person steps in when the rule asks for it.",
        needs: "The rules for hours and what a person must confirm.",
        chat: [
          ["Customer", "Hi, are there appointments tomorrow?"],
          ["Assistant", "Tomorrow there is space at 10 and at 3. Which works for you?"],
          ["Customer", "At 10."],
          ["Assistant", "It's noted. We'll write if anything changes."],
        ],
      },
      {
        id: "tiendas" as const,
        name: "Shop or boutique",
        problem: "Questions about products, sizes, availability, and delivery repeat.",
        steps: [
          "The assistant answers what is already defined.",
          "It saves the details of the person who is interested.",
          "It hands the conversation to a person when needed.",
        ],
        expected: "Repeated questions follow one path, and a person steps in only when needed.",
        needs: "The product information you already use and the rule for when it goes to a person.",
        chat: [] as [string, string][],
      },
      {
        id: "servicios" as const,
        name: "Service business",
        problem: "Appointments, follow-up after a quote, and questions live in separate chats.",
        steps: [
          "An appointment reminder goes out.",
          "There is a follow-up after the quote.",
          "Questions get classified.",
        ],
        expected: "Those three steps no longer depend on memory.",
        needs: "How you book today and which questions you want to separate.",
        chat: [] as [string, string][],
      },
    ],
    calculatorTitle: "Estimate the value of the time you could get back",
    calculatorNote:
      "Illustrative estimate of the value of the time recovered. The real result depends on the process, the quality of the implementation, and tool costs.",
    fields: {
      dailyHours: "Daily hours on repetitive tasks",
      daysPerMonth: "Days worked per month",
      hourlyValue: "Estimated value of one hour",
      recoverablePercent: "Percent that can be recovered",
    },
    outputs: {
      hours: "Hours recovered per month",
      month: "Estimated value per month",
      year: "Annual projection",
    },
    placeholder: "—",
    aboutTitle: "Who's behind this",
    aboutLead: "Behind every automation is someone who understands the technology and the business.",
    bio: "I'm Emmanuel, a developer and entrepreneur. I like building technology that solves real problems. I'm a systems engineer from the Universidad Nacional.",
    quote:
      "My goal is not to recommend tools because they are in fashion. It is to help you identify which processes in your business can improve and how to implement technology that actually adds value.",
    projectsTitle: "Projects I took part in",
    projects: [
      {
        name: "Studio Framezz",
        href: "https://studioframezz.com",
        problem: "At a sports event it is hard to find each person's photos.",
        contribution: "I built Studio Framezz, a project for sports-event photography.",
      },
      {
        name: "Cavos",
        href: "https://cavos.xyz/",
        problem: "Opening a wallet should not start with a seed phrase.",
        contribution: "I co-founded Cavos so an app can open a wallet with a Google or Apple account.",
      },
      {
        name: "Lumos",
        href: "",
        problem: "Someone managing liquidity needs an estimate before moving a position.",
        contribution: "I built Lumos, a liquidity manager for estimates and simulations.",
      },
      {
        name: "Go Stark Me",
        href: "",
        problem: "Raising funds on Starknet should not require a lesson on wallets.",
        contribution: "I built Go Stark Me so fundraising does not start with that lesson.",
      },
    ],
    casesTitle: "Results that go beyond the technology.",
    packagesTitle: "Choose where to start",
    recommended: "Recommended",
    bookCta: "Book your session",
    reserveTitle: "How you book",
    reserve: [
      "You write on WhatsApp with the type of business and the problem.",
      "We reply with the process and how to pay.",
      "You prepare the session with a prior diagnosis. The diagnosis is sent on WhatsApp.",
    ],
    includesTitle: "What's included and what isn't",
    includesHeading: "What's included",
    excludesHeading: "What isn't included",
    includes: [
      "A prior diagnosis.",
      "A 90-minute session.",
      "Prioritization of opportunities.",
      "Guided implementation of a first automation if the scope and the tools allow it.",
      "Recommendations and next steps.",
      `7 days of WhatsApp accompaniment ${SUPPORT_HOURS.en}, within the agreed scope.`,
    ],
    excludes: [
      "Licenses, third-party subscriptions, and API usage, unless stated.",
      "The full technical implementation. That is Business Setup and is quoted separately.",
      "A scope different from the one that was agreed.",
    ],
    fitTitle: "Which businesses fit",
    fit: "Not necessarily every business. We review the process first and tell you whether it makes sense.",
    prepareTitle: "What to prepare",
    prepare: "An example of the current process, the tools you use, and the main problem.",
    packages: [
      {
        id: "discovery" as const,
        name: "Discovery",
        message: "discovery" as const,
        items: ["Initial diagnosis.", "Opportunities.", "Tool recommendations.", "Prioritization and an action plan."],
      },
      {
        id: "session" as const,
        name: "Business Automation Session",
        message: "session" as const,
        recommended: true,
        items: [
          "A prior diagnosis.",
          "A personalized 90-minute session.",
          "Prioritization of opportunities.",
          "Guided implementation of a first automation if the scope and the tools allow it.",
          "Recommendations and next steps.",
          `7 days of WhatsApp accompaniment ${SUPPORT_HOURS.en}.`,
        ],
      },
      {
        id: "setup" as const,
        name: "Business Setup",
        message: "setup" as const,
        items: [
          "Process analysis.",
          "Agreed design, configuration, and implementation.",
          "Tests, basic training, documentation, and handoff.",
          "The scope depends on the complexity.",
        ],
      },
      {
        id: "monthly" as const,
        name: "Monthly accompaniment",
        message: "monthly" as const,
        items: ["Ongoing optimization.", "Support within the scope.", "Recommendations and follow-up."],
      },
    ],
    howTitle: "How it works",
    howNote: "The scope depends on the package.",
    steps: ["We analyze your business.", "We design a solution.", "We implement and improve it."],
    exploratoryLead: "If you don't know where to start,",
    exploratoryLink: "book a 15-minute call",
    exploratoryTail: "at no cost.",
    exploratoryDetail:
      "The goal is to review your case and tell you whether the session makes sense. It lasts 15 minutes, on WhatsApp or a call.",
    exploratoryCta: "Book an exploratory call",
    faqTitle: "Common questions",
    finalTitle: "Your business doesn't need more manual work. It needs better processes.",
    finalBody: "Tell us how your business works and let's see what we can automate.",
  },
} as const;

const faq = {
  es: [
    {
      question: "¿Necesito saber de IA o programar?",
      answer:
        "No. No hace falta saber de inteligencia artificial para empezar. Algunas implementaciones pueden requerir apoyo técnico.",
    },
    {
      question: "¿Necesito saber programar?",
      answer: "No. Algunas implementaciones pueden requerir apoyo técnico.",
    },
    {
      question: "¿Qué negocios pueden beneficiarse?",
      answer:
        "Pymes, emprendedores y profesionales independientes en Costa Rica. No es para cualquier caso: primero revisamos el proceso.",
    },
    {
      question: "¿Sirve para cualquier negocio?",
      answer: "No necesariamente. Primero revisamos el proceso y te decimos si tiene sentido.",
    },
    {
      question: "¿Qué herramientas usan?",
      answer:
        "Depende del proceso. Grok Bot y Cursor son recursos para construir, no el producto. Grok Bot es un asistente con inteligencia artificial que contesta mensajes, manda recordatorios y hace tareas repetidas. No prometemos una herramienta específica.",
    },
    {
      question: "¿Debo pagar suscripciones adicionales?",
      answer:
        "Las licencias, suscripciones de terceros y el consumo de API no están incluidos, salvo que se indique.",
    },
    {
      question: "¿La asesoría incluye implementación?",
      answer:
        "Depende del paquete. La Business Automation Session incluye una implementación guiada de una primera automatización si el alcance y las herramientas lo permiten. La implementación técnica completa es Business Setup.",
    },
    {
      question: "¿Me van a dejar una automatización funcionando?",
      answer:
        "La sesión incluye una implementación guiada de una primera automatización si el alcance y las herramientas lo permiten. La implementación completa es Business Setup. No es una garantía de ahorro.",
    },
    {
      question: "¿Cuánto tarda una implementación?",
      answer: "Depende del proceso y del paquete. No prometemos un plazo fijo.",
    },
    {
      question: "¿Puedo contratar solo una asesoría?",
      answer: "Sí. Podés empezar por Discovery o por la Business Automation Session, sin el acompañamiento mensual.",
    },
    {
      question: "¿Qué pasa después de los 7 días?",
      answer: `El acompañamiento de esos 7 días es por WhatsApp, ${SUPPORT_HOURS.es}. Si querés seguir, el acompañamiento mensual es un paquete aparte. Escribinos y te contamos el detalle.`,
    },
    {
      question: "¿Puedo contratar soporte mensual?",
      answer:
        "Sí. El acompañamiento mensual es un paquete aparte: optimización, soporte según el alcance, recomendaciones y seguimiento.",
    },
    {
      question: "¿Qué tengo que preparar?",
      answer: "Un ejemplo del proceso actual, las herramientas que usás y el principal problema.",
    },
    {
      question: "¿Para qué es la llamada de 15 minutos?",
      answer:
        "Para revisar tu caso y decirte si la sesión tiene sentido. Dura 15 minutos, por WhatsApp o llamada. No tiene costo y no es una implementación.",
    },
    {
      question: "¿Cuánto cuesta?",
      answer: "Escribinos por WhatsApp y te pasamos el detalle según tu negocio.",
    },
  ],
  en: [
    {
      question: "Do I need to know about AI or how to code?",
      answer:
        "No. You don't need to know about artificial intelligence to start. Some implementations can require technical support.",
    },
    {
      question: "Do I need to know how to code?",
      answer: "No. Some implementations can require technical support.",
    },
    {
      question: "Which businesses can benefit?",
      answer:
        "Small businesses, entrepreneurs, and independent professionals in Costa Rica. It is not for every case: we review the process first.",
    },
    {
      question: "Does it work for any business?",
      answer: "Not necessarily. We review the process first and tell you whether it makes sense.",
    },
    {
      question: "Which tools do you use?",
      answer:
        "It depends on the process. Grok Bot and Cursor are resources for building, not the product. Grok Bot is an AI assistant that answers messages, sends reminders, and does repetitive tasks. We don't promise a specific tool.",
    },
    {
      question: "Do I have to pay extra subscriptions?",
      answer: "Licenses, third-party subscriptions, and API usage are not included, unless stated.",
    },
    {
      question: "Does the advisory include implementation?",
      answer:
        "It depends on the package. The Business Automation Session includes guided implementation of a first automation if the scope and the tools allow it. The full technical implementation is Business Setup.",
    },
    {
      question: "Will you leave an automation running?",
      answer:
        "The session includes guided implementation of a first automation if the scope and the tools allow it. The full implementation is Business Setup. It is not a guarantee of savings.",
    },
    {
      question: "How long does an implementation take?",
      answer: "It depends on the process and the package. We don't promise a fixed timeline.",
    },
    {
      question: "Can I hire only one advisory?",
      answer: "Yes. You can start with Discovery or the Business Automation Session, without monthly accompaniment.",
    },
    {
      question: "What happens after the 7 days?",
      answer: `Those 7 days of accompaniment are on WhatsApp, ${SUPPORT_HOURS.en}. If you want to continue, monthly accompaniment is a separate package. Write to us and we'll tell you the details.`,
    },
    {
      question: "Can I hire monthly support?",
      answer:
        "Yes. Monthly accompaniment is a separate package: optimization, support within the scope, recommendations, and follow-up.",
    },
    {
      question: "What do I need to prepare?",
      answer: "An example of the current process, the tools you use, and the main problem.",
    },
    {
      question: "What is the 15-minute call for?",
      answer:
        "To review your case and tell you whether the session makes sense. It lasts 15 minutes, on WhatsApp or a call. It has no cost and it is not an implementation.",
    },
    {
      question: "How much does it cost?",
      answer: "Write to us on WhatsApp and we'll send you the details for your business.",
    },
  ],
} as const;

export type NicheId = "clinicas" | "tiendas" | "servicios";

export function landingCopy(lang: Lang) {
  return { ...copy[lang], faq: [...faq[lang]] };
}

export type LandingCopy = ReturnType<typeof landingCopy>;

const niches = {
  es: {
    clinicas: {
      kicker: "Clínicas en Costa Rica",
      title: "Automatización de WhatsApp para clínicas en Costa Rica",
      description:
        "Te ayudamos a ordenar las consultas de citas por WhatsApp en clínicas de Costa Rica. Ejemplo ilustrativo, sin prometer un resultado.",
      metaTitle: "Automatización de WhatsApp para clínicas en Costa Rica",
      metaDescription:
        "Consultoría de inteligencia artificial para clínicas en Costa Rica. Un ejemplo ilustrativo de citas por WhatsApp y un siguiente paso por mensaje.",
      h1: "Tu clínica puede responder las citas sin que vos estés en el chat.",
      body: "Este ejemplo muestra un camino ilustrativo: alguien pregunta si hay citas, el asistente responde según las reglas y la persona elige. No es un cliente real ni un resultado prometido.",
      points: [
        "El asistente usa las reglas de horarios del negocio.",
        "El cliente elige y recibe una confirmación o instrucciones.",
        "Una persona entra cuando la regla lo pide.",
      ],
    },
    tiendas: {
      kicker: "Tiendas en Costa Rica",
      title: "Automatización de WhatsApp para tiendas en Costa Rica",
      description:
        "Te ayudamos a atender preguntas de productos, tallas y entregas en tiendas de Costa Rica. Ejemplo ilustrativo.",
      metaTitle: "Automatización de WhatsApp para tiendas en Costa Rica",
      metaDescription:
        "Implementación de IA para tiendas y pymes en Costa Rica. Un ejemplo ilustrativo de preguntas frecuentes, sin un resultado prometido.",
      h1: "Tu tienda puede contestar lo repetido y pasar a una persona cuando hace falta.",
      body: "Este ejemplo muestra un camino ilustrativo para una tienda o boutique: preguntas de productos, tallas, disponibilidad y entregas, datos de quien está interesado, y un paso a una persona cuando hace falta.",
      points: [
        "Las respuestas salen de la información que el negocio ya usa.",
        "Se anotan los datos de quien pregunta.",
        "Una persona sigue la conversación cuando la regla lo pide.",
      ],
    },
    servicios: {
      kicker: "Negocios de servicios en Costa Rica",
      title: "Automatización para negocios de servicios en Costa Rica",
      description:
        "Te ayudamos con recordatorios, seguimiento de cotizaciones y clasificación de consultas. Ejemplo ilustrativo para negocios de servicios en Costa Rica.",
      metaTitle: "Automatización para negocios de servicios en Costa Rica",
      metaDescription:
        "Consultoría de automatización para negocios de servicios en Costa Rica. Un ejemplo ilustrativo de citas, cotizaciones y consultas.",
      h1: "Tu negocio de servicios puede recordar citas y dar seguimiento sin depender de la memoria.",
      body: "Este ejemplo muestra un camino ilustrativo: un recordatorio de la cita, un seguimiento después de la cotización y una clasificación de las consultas. No es un cliente real.",
      points: [
        "El recordatorio sale según cómo agendan hoy.",
        "La cotización sin respuesta tiene un seguimiento.",
        "Las consultas se separan para que una persona vea las que lo necesitan.",
      ],
    },
  },
  en: {
    clinicas: {
      kicker: "Clinics in Costa Rica",
      title: "WhatsApp automation for clinics in Costa Rica",
      description:
        "We help clinics in Costa Rica organize appointment questions on WhatsApp. An illustrative example, with no promised result.",
      metaTitle: "WhatsApp automation for clinics in Costa Rica",
      metaDescription:
        "AI consulting for clinics in Costa Rica. An illustrative example of appointments on WhatsApp, and a next step by message.",
      h1: "Your clinic can answer appointment questions without you staying in the chat.",
      body: "This example shows an illustrative path: someone asks if there are appointments, the assistant answers according to the rules, and the person chooses. It is not a real client or a promised result.",
      points: [
        "The assistant uses the hour rules you define.",
        "The customer chooses and receives a confirmation or instructions.",
        "A person steps in when the rule asks for it.",
      ],
    },
    tiendas: {
      kicker: "Shops in Costa Rica",
      title: "WhatsApp automation for shops in Costa Rica",
      description:
        "We help shops in Costa Rica handle questions about products, sizes, and delivery. An illustrative example.",
      metaTitle: "WhatsApp automation for shops in Costa Rica",
      metaDescription:
        "AI implementation for shops and small businesses in Costa Rica. An illustrative example of frequent questions, with no promised result.",
      h1: "Your shop can answer what repeats and hand off to a person when needed.",
      body: "This example shows an illustrative path for a shop or boutique: questions about products, sizes, availability, and delivery, details from the person who is interested, and a handoff when needed.",
      points: [
        "Answers come from the information you already use.",
        "The details of the person asking are saved.",
        "A person continues the conversation when the rule asks for it.",
      ],
    },
    servicios: {
      kicker: "Service businesses in Costa Rica",
      title: "Automation for service businesses in Costa Rica",
      description:
        "We help with reminders, quote follow-up, and sorting questions. An illustrative example for service businesses in Costa Rica.",
      metaTitle: "Automation for service businesses in Costa Rica",
      metaDescription:
        "Automation consulting for service businesses in Costa Rica. An illustrative example of appointments, quotes, and questions.",
      h1: "Your service business can remember appointments and follow up without relying on memory.",
      body: "This example shows an illustrative path: an appointment reminder, a follow-up after a quote, and a way to sort questions. It is not a real client.",
      points: [
        "The reminder follows how you book today.",
        "A quote with no reply gets a follow-up.",
        "Questions are separated so a person sees the ones that need them.",
      ],
    },
  },
} as const;

export function nicheCopy(lang: Lang, id: NicheId) {
  return niches[lang][id];
}

export const NICHE_IDS: NicheId[] = ["clinicas", "tiendas", "servicios"];
