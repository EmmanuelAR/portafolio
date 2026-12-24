import type { Lang } from "./i18n";

export type OgLine = { text: string; highlight?: string };

export type OgCard = {
  lines: OgLine[];
  footer: string;
};

export function ogCard(kind: "home" | "portafolio", lang: Lang): OgCard {
  if (kind === "home") {
    return lang === "en"
      ? {
          lines: [
            { text: "hi. i'm emmanuel." },
            { text: "i build products" },
            { text: "and automate businesses.", highlight: "businesses." },
          ],
          footer: "cavos · framezz · costa rica",
        }
      : {
          lines: [
            { text: "hola. soy emmanuel." },
            { text: "construyo productos" },
            { text: "y automatizo negocios.", highlight: "negocios." },
          ],
          footer: "cavos · framezz · costa rica",
        };
  }

  return lang === "en"
    ? {
        lines: [
          { text: "founder &" },
          { text: "software engineer", highlight: "engineer" },
        ],
        footer: "cavos · framezz · snap finance",
      }
    : {
        lines: [
          { text: "fundador e" },
          { text: "ingeniero de software", highlight: "software" },
        ],
        footer: "cavos · framezz · snap finance",
      };
}

export function landingOgLines(lang: Lang): {
  titleLines: string[];
  tagline: string;
  footer: string;
} {
  if (lang === "en") {
    return {
      titleLines: ["Your business can", "do more, without", "you having to", "work more."],
      tagline: "AI for your business",
      footer: "ai consulting · costa rica",
    };
  }
  return {
    titleLines: ["Tu negocio puede", "hacer más, sin que", "vos tengás que", "trabajar más."],
    tagline: "IA para tu negocio",
    footer: "consultoría de ia · costa rica",
  };
}
