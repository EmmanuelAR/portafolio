import type { Lang } from "./i18n";

/** `==word==` in any string below draws the blue marker, rendered by <Marked />. */

export interface CaseStudy {
  id: "snap" | "cavos" | "framezz";
  name: string;
  role: string;
  url?: string;
  problem: string;
  did: string;
  result: string;
  tech: string;
  /** Says out loud what the diagram shows. */
  caption: string;
}
export interface Project {
  name: string;
  stack: string;
  blurb: string;
}
export interface NowItem {
  title: string;
  text: string;
  href?: "/asesorias";
}
export interface Milestone {
  date: string;
  title: string;
  text: string;
}
export interface SkillGroup {
  label: string;
  items: string;
}
export interface SiteContent {
  nav: {
    home: string;
    main: string;
    language: string;
    skip: string;
    about: string;
    work: string;
    talk: string;
    cv: string;
    asesorias: string;
    portafolio: string;
    menu: string;
    close: string;
  };
  hero: {
    greeting: string;
    headline: string;
    lead: string;
    location: string;
    cta: { primary: string; secondary: string };
  };
  work: {
    heading: string;
    hint: string;
    labels: { problem: string; did: string; result: string };
    cases: CaseStudy[];
    experimentsHeading: string;
    projects: Project[];
  };
  about: { heading: string; paragraphs: string[] };
  now: { heading: string; items: NowItem[] };
  story: { heading: string; milestones: Milestone[] };
  skills: { heading: string; groups: SkillGroup[] };
  github: {
    heading: string;
    unavailable: string;
    contributions: string;
    commits: string;
    prs: string;
    streak: (n: number) => string;
    topLangs: string;
  };
  talk: { heading: string; body: string; socialsLabel: string; marked: string };
  cta: {
    cv: string;
    book: string;
    email: string;
    asesorias: string;
    download: string;
    close: string;
  };
  footer: { place: string; label: string; top: string };
}

export const NAME = "Emmanuel Agüero Rojas";
export const BRAND = "Emmanuel Agüero Rojas";
export const X_HANDLE = "EmmanuelDevCr";
// Your PUBLIC Cal.com booking link, e.g. "emmanuel-aguero" or "emmanuel-aguero/30min".
// Leave empty to hide the "Book a call" button.
export const CAL_LINK = "emmanuel-aguero-rojas-qgavpz/15min";

export const LINKS = {
  github: "https://github.com/EmmanuelAR",
  linkedin: "https://linkedin.com/in/emmanuelaguerorojas",
  instagram: "https://www.instagram.com/ear.dev/",
  x: `https://x.com/${X_HANDLE}`,
  telegram: "https://t.me/EmmanuelDevCr",
  whatsapp: "https://wa.me/50684339541",
  email: "emmanuelaguerorojas@gmail.com",
  cv: "/EmmanuelAguero_CV_2026.pdf",
};

export const SOCIALS: { label: string; href: string }[] = [
  { label: "github", href: LINKS.github },
  { label: "linkedin", href: LINKS.linkedin },
  { label: "x", href: LINKS.x },
  { label: "instagram", href: LINKS.instagram },
];

// Most-used languages shown under the GitHub grid when the API has no data.
export const TOP_LANGUAGES = ["TypeScript", "Cairo", "Solidity", "Java", "Python"];

const LANGUAGES = "Java, TypeScript, JavaScript, SQL, Python";
const BACKEND = "Spring Boot, Node.js, REST APIs, PostgreSQL";
const WEB = "Next.js, React";
const CLOUD = "AWS, CI/CD";
const AI_TOOLS = "Claude Code, Grok Build";
const ONCHAIN = "Solidity, Cairo, Starknet, Ethereum";

export const content: Record<Lang, SiteContent> = {
  en: {
    nav: {
      home: "home",
      main: "Main",
      language: "Language",
      skip: "Skip to content",
      about: "about",
      work: "work",
      talk: "talk",
      cv: "cv",
      asesorias: "Consulting",
      portafolio: "portfolio",
      menu: "menu",
      close: "close",
    },
    hero: {
      greeting: "hi. i'm emmanuel.",
      headline: "i build ==products.==",
      lead: "i co-founded Cavos and Studio Framezz. by day i'm an SDE III at Snap Finance: i run the onboarding backend, where ~$95M goes through every month.",
      location: "Alajuela, Costa Rica · GMT-6",
      cta: { primary: "book a call", secondary: "see the work" },
    },
    work: {
      heading: "work",
      hint: "tap the ones you want to talk about and they go into the call notes.",
      labels: { problem: "problem", did: "what i did", result: "result" },
      cases: [
        {
          id: "snap",
          name: "Snap Finance",
          role: "SDE III, onboarding",
          problem: "when sign-up fails, the person never finishes the application and the business loses them.",
          did: "i run the backend: design, delivery, and on-call when something breaks. i traced the failures that kept coming back to their cause and fixed them.",
          result: "~$95M a month in applications goes through it today.",
          tech: "Java, Spring Boot, Node.js, AWS",
          caption: "Diagram: every dot is a person. My job is that they don't get lost on the way.",
        },
        {
          id: "cavos",
          name: "Cavos",
          role: "co-founder",
          url: "https://cavos.xyz/",
          problem: "using a crypto app meant installing an extension and storing twelve words.",
          did: "you sign in with Google or Apple and your wallet is ready. no seed phrase, and the key is still yours. i designed and built that flow.",
          result: "$25K pre-seed. Jokers of Neon and CofiBlocks use it in production.",
          tech: "Next.js, Solidity, Cairo",
          caption: "Diagram: you sign in with your account, the key stays on your device, and the wallet is ready.",
        },
        {
          id: "framezz",
          name: "Studio Framezz",
          role: "co-founder",
          url: "https://studioframezz.com/en",
          problem: "a race leaves thousands of photos, and nobody wants to look for theirs one by one.",
          did: "i built the platform: you upload a selfie and your photos come up. i also go to the events to fix things live.",
          result: "40K+ photos across 12+ races, among them Ironman 70.3 and the Disney half marathon.",
          tech: "Next.js, AWS",
          caption: "Diagram: one selfie, and out of thousands of photos only yours are left.",
        },
      ],
      experimentsHeading: "experiments",
      projects: [
        {
          name: "Lumos",
          stack: "Next.js, Cairo",
          blurb: "a liquidity manager for concentrated pools, with impermanent-loss estimates and position simulations. it won a hackathon.",
        },
        {
          name: "Go Stark Me",
          stack: "Next.js, Cairo",
          blurb: "fundraising on Starknet for people who don't want a wallet lecture. it won a hackathon.",
        },
      ],
    },
    about: {
      heading: "about",
      paragraphs: [
        "i'm from Costa Rica. i make software and gather people who do too.",
        "i joined Snap Finance as an intern and today i'm an SDE III. on the side, i co-founded two companies.",
      ],
    },
    now: {
      heading: "now",
      items: [
        {
          title: "Build ambassador, SpaceXSI Community",
          text: "a community of people building software with AI. i organized 3 events, with 100+ people at each one.",
        },
        { title: "ear.dev", text: "AI automation for businesses in Costa Rica.", href: "/asesorias" },
      ],
    },
    story: {
      heading: "story",
      milestones: [
        { date: "2018–2022", title: "Universidad Nacional", text: "systems engineering degree." },
        { date: "Jan 2023", title: "Snap Finance", text: "i came in as an intern. three promotions later, SDE III." },
        { date: "Apr 2025", title: "Cavos", text: "first company as a co-founder." },
        { date: "May 2025", title: "Studio Framezz", text: "the second one, a month later." },
        { date: "Aug 2026", title: "SpaceXSI Community", text: "build ambassador." },
      ],
    },
    skills: {
      heading: "craft",
      groups: [
        { label: "languages", items: LANGUAGES },
        { label: "backend", items: BACKEND },
        { label: "web", items: WEB },
        { label: "cloud and delivery", items: CLOUD },
        { label: "AI tools", items: AI_TOOLS },
        { label: "onchain", items: ONCHAIN },
      ],
    },
    github: {
      heading: "GitHub",
      unavailable: "contribution data unavailable right now.",
      contributions: "contributions in the last year",
      commits: "commits",
      prs: "pull requests",
      streak: (n) => `${n}-day streak`,
      topLangs: "most used",
    },
    talk: {
      heading: "if you're building something, ==let's talk==.",
      body: "founders, engineers, communities: i answer fast.",
      socialsLabel: "elsewhere",
      marked: "you marked",
    },
    cta: {
      cv: "view cv",
      book: "book a call",
      email: "email me",
      asesorias: "automate your business →",
      download: "download",
      close: "close",
    },
    footer: { place: "Alajuela, Costa Rica.", label: "Footer", top: "Back to top" },
  },
  es: {
    nav: {
      home: "inicio",
      main: "Principal",
      language: "Idioma",
      skip: "Ir al contenido",
      about: "sobre mí",
      work: "trabajo",
      talk: "hablemos",
      cv: "cv",
      asesorias: "asesorías",
      portafolio: "portafolio",
      menu: "menú",
      close: "cerrar",
    },
    hero: {
      greeting: "hola. soy emmanuel.",
      headline: "construyo ==productos.==",
      lead: "cofundé Cavos y Studio Framezz. de día soy SDE III en Snap Finance: llevo el backend de onboarding, por donde pasan ~$95M al mes.",
      location: "Alajuela, Costa Rica · GMT-6",
      cta: { primary: "agendar llamada", secondary: "ver el trabajo" },
    },
    work: {
      heading: "trabajo",
      hint: "tocá los que te interesan y quedan en las notas de la llamada.",
      labels: { problem: "problema", did: "qué hice", result: "resultado" },
      cases: [
        {
          id: "snap",
          name: "Snap Finance",
          role: "SDE III, onboarding",
          problem: "si el registro falla, la persona no termina la solicitud y el negocio la pierde.",
          did: "llevo el backend: diseño, entrega y soporte cuando algo se cae. busqué la causa de las fallas que se repetían y las corregí.",
          result: "hoy pasan por ahí ~$95M al mes en solicitudes.",
          tech: "Java, Spring Boot, Node.js, AWS",
          caption: "Esquema: cada punto es una persona. Mi trabajo es que no se quede en el camino.",
        },
        {
          id: "cavos",
          name: "Cavos",
          role: "cofundador",
          url: "https://cavos.xyz/",
          problem: "para usar una app cripto había que instalar una extensión y guardar doce palabras.",
          did: "entrás con Google o Apple y ya tenés tu wallet. sin frase semilla, y la llave sigue siendo tuya. diseñé y construí ese flujo.",
          result: "$25K de pre-seed. Jokers of Neon y CofiBlocks lo usan en producción.",
          tech: "Next.js, Solidity, Cairo",
          caption: "Esquema: entrás con tu cuenta, la llave queda en tu dispositivo y la wallet está lista.",
        },
        {
          id: "framezz",
          name: "Studio Framezz",
          role: "cofundador",
          url: "https://studioframezz.com/en",
          problem: "una carrera deja miles de fotos y nadie quiere buscar la suya una por una.",
          did: "armé la plataforma: subís una selfie y salen tus fotos. también voy a los eventos a resolver en vivo.",
          result: "40K+ fotos en 12+ carreras, entre ellas Ironman 70.3 y la media maratón de Disney.",
          tech: "Next.js, AWS",
          caption: "Esquema: una selfie, y de miles de fotos quedan solo las tuyas.",
        },
      ],
      experimentsHeading: "experimentos",
      projects: [
        {
          name: "Lumos",
          stack: "Next.js, Cairo",
          blurb: "gestor de liquidez para pools concentrados, con pérdida impermanente y simulación de posiciones. ganó un hackathon.",
        },
        {
          name: "Go Stark Me",
          stack: "Next.js, Cairo",
          blurb: "recaudación en Starknet para quien no quiere una clase de wallets. ganó un hackathon.",
        },
      ],
    },
    about: {
      heading: "sobre mí",
      paragraphs: [
        "soy de Costa Rica. hago software y junto gente que también.",
        "entré a Snap Finance como intern y hoy soy SDE III. en paralelo, cofundé dos empresas.",
      ],
    },
    now: {
      heading: "ahora",
      items: [
        {
          title: "Build ambassador, SpaceXSI Community",
          text: "una comunidad de gente que construye software con IA. organicé 3 eventos, con más de 100 personas en cada uno.",
        },
        { title: "ear.dev", text: "automatización con IA para negocios en Costa Rica.", href: "/asesorias" },
      ],
    },
    story: {
      heading: "historia",
      milestones: [
        { date: "2018–2022", title: "Universidad Nacional", text: "ingeniería en sistemas." },
        { date: "ene 2023", title: "Snap Finance", text: "entré como intern. tres promociones después, SDE III." },
        { date: "abr 2025", title: "Cavos", text: "la primera empresa como cofundador." },
        { date: "may 2025", title: "Studio Framezz", text: "la segunda, un mes después." },
        { date: "ago 2026", title: "SpaceXSI Community", text: "build ambassador." },
      ],
    },
    skills: {
      heading: "oficio",
      groups: [
        { label: "lenguajes", items: LANGUAGES },
        { label: "backend", items: BACKEND },
        { label: "web", items: WEB },
        { label: "cloud y entrega", items: CLOUD },
        { label: "herramientas de IA", items: AI_TOOLS },
        { label: "onchain", items: ONCHAIN },
      ],
    },
    github: {
      heading: "GitHub",
      unavailable: "datos de contribuciones no disponibles por ahora.",
      contributions: "contribuciones en el último año",
      commits: "commits",
      prs: "pull requests",
      streak: (n) => (n === 1 ? "racha de 1 día" : `racha de ${n} días`),
      topLangs: "más usados",
    },
    talk: {
      heading: "si estás construyendo algo, ==hablemos==.",
      body: "founders, ingenieros y comunidades: respondo rápido.",
      socialsLabel: "también en",
      marked: "marcaste",
    },
    cta: {
      cv: "ver cv",
      book: "agendar llamada",
      email: "escribime",
      asesorias: "automatizá tu negocio →",
      download: "descargar",
      close: "cerrar",
    },
    footer: { place: "Alajuela, Costa Rica.", label: "Pie de página", top: "Volver arriba" },
  },
};
