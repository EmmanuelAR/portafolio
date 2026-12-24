import type { Metadata } from "next";
import { LINKS, NAME, X_HANDLE } from "./content";
import type { Lang } from "./i18n";
import { SITE_NAME, SITE_TITLE, SITE_URL } from "./site";

export type PageSearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

/** Active lang from `?lang=`. Spanish is the default when absent or not `en`. */
export function langFromSearchParams(
  sp: Record<string, string | string[] | undefined> | undefined
): Lang {
  const raw = sp?.lang;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === "en" ? "en" : "es";
}

/**
 * Absolute page URL. Spanish is the bare path. Home has no trailing slash,
 * matching the canonical Next emits for `/`. English home keeps the slash
 * before the query (`/?lang=en`), which is the form the metadata resolver writes.
 */
export function pageUrl(path: string, lang: Lang): string {
  if (path === "/") {
    return lang === "en" ? `${SITE_URL}/?lang=en` : SITE_URL;
  }
  const base = `${SITE_URL}${path}`;
  return lang === "en" ? `${base}?lang=en` : base;
}

/** hreflang and self-referencing canonical. Each language points at itself. */
export function pageAlternates(path: string, lang: Lang): Metadata["alternates"] {
  const es = pageUrl(path, "es");
  const en = pageUrl(path, "en");
  return {
    canonical: lang === "en" ? en : es,
    languages: {
      es,
      en,
      "x-default": es,
    },
  };
}

function ogImageUrl(path: string, lang: Lang): string {
  const base = path === "/" ? `${SITE_URL}/opengraph-image` : `${SITE_URL}${path}/opengraph-image`;
  return lang === "en" ? `${base}?lang=en` : base;
}

export function localizedPageMeta({
  path,
  lang,
  title,
  description,
  imageAlt,
}: {
  path: string;
  lang: Lang;
  title: string;
  description: string;
  imageAlt: string;
}): Metadata {
  const image = {
    url: ogImageUrl(path, lang),
    width: 1200,
    height: 630,
    alt: imageAlt,
  };
  return {
    title,
    description,
    alternates: pageAlternates(path, lang),
    openGraph: {
      url: pageUrl(path, lang),
      siteName: SITE_NAME,
      title,
      description,
      locale: lang === "es" ? "es_CR" : "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image,
    },
  };
}

/** One identity for the whole site, so search engines join the pages about the same person. */
export const PERSON_ID = `${SITE_URL}/#emmanuel`;

/** Role copy follows the active language. */
export function personJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: NAME,
    alternateName: "emmanuel agüero",
    url: SITE_URL,
    image: `${SITE_URL}/brand/avatar-logo.png`,
    jobTitle:
      lang === "en" ? "Founder & Software Engineer" : "Fundador e ingeniero de software",
    description: hubMeta[lang].description,
    email: `mailto:${LINKS.email}`,
    nationality: { "@type": "Country", name: "Costa Rica" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Alajuela",
      addressCountry: "CR",
    },
    sameAs: [
      LINKS.github,
      LINKS.linkedin,
      LINKS.instagram,
      `https://x.com/${X_HANDLE}`,
    ],
    worksFor: [
      { "@type": "Organization", name: "Cavos", url: "https://cavos.xyz/" },
      { "@type": "Organization", name: "Studio Framezz", url: "https://studioframezz.com/en" },
      { "@type": "Organization", name: "Snap Finance" },
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Universidad Nacional, Costa Rica" },
      { "@type": "CollegeOrUniversity", name: "Universidad CENFOTEC" },
    ],
    knowsAbout: [
      "Backend engineering",
      "Fintech",
      "Web3",
      "Starknet",
      "Account abstraction",
      "Next.js",
      "AWS",
    ],
  };
}

export const hubMeta: Record<Lang, { title: string; description: string }> = {
  es: {
    title: "Emmanuel Agüero Rojas — fundador e ingeniero de software",
    description:
      "Construyo productos y automatizo negocios en Costa Rica. Cofundador de Cavos y Studio Framezz, y SDE III en Snap Finance.",
  },
  en: {
    title: SITE_TITLE,
    description:
      "I build products and automate businesses in Costa Rica. Co-founder of Cavos and Studio Framezz, and SDE III at Snap Finance.",
  },
};

export const portafolioMeta: Record<Lang, { title: string; description: string }> = {
  es: {
    title: "Portafolio de Emmanuel Agüero: Cavos, Framezz y Snap Finance",
    description:
      "Tres casos con problema, trabajo y resultado: el onboarding de Snap Finance, las wallets de Cavos y las fotos de carrera de Studio Framezz.",
  },
  en: {
    title: "Emmanuel Agüero's portfolio: Cavos, Framezz, and Snap Finance",
    description:
      "Three cases with the problem, the work, and the result: onboarding at Snap Finance, wallets at Cavos, and race photos at Studio Framezz.",
  },
};

/** Alt text for the generated Open Graph images, in the page language. */
export const pageImageAlt: Record<"home" | "portafolio" | "asesorias", Record<Lang, string>> = {
  home: {
    es: "Emmanuel Agüero Rojas — fundador e ingeniero de software",
    en: "Emmanuel Agüero Rojas — founder & software engineer",
  },
  portafolio: {
    es: "Emmanuel Agüero — fundador e ingeniero de software",
    en: "Emmanuel Agüero — founder & software engineer",
  },
  asesorias: {
    es: "Asesoría de automatización con IA — Emmanuel Agüero Rojas",
    en: "AI automation consulting — Emmanuel Agüero Rojas",
  },
};

/**
 * Replaces the root layout keywords on `/asesorias` only.
 * One string, not an array: Next joins keyword arrays with "," and would drop
 * the spaces in this value.
 */
export const asesoriasPageKeywords =
  "automatización de negocios Costa Rica, inteligencia artificial para empresas Costa Rica, consultoría de inteligencia artificial, automatización de WhatsApp para negocios, implementación de IA para pymes";

export const asesoriasCatalogMeta: Record<
  Lang,
  { title: string; description: string }
> = {
  es: {
    title: "Asesoría de automatización con IA para emprendedores en Costa Rica",
    description:
      "¿Sin tiempo para redes, con las cuentas enredadas o el inventario a mano? Diagnóstico previo, una sesión de 90 minutos y 7 días de dudas por WhatsApp.",
  },
  en: {
    title: "AI Automation Consulting for Businesses in Costa Rica",
    description:
      "No time for social media, finances tangled, or inventory tracked by hand? A prior diagnosis, a 90-minute session, and 7 days of questions on WhatsApp.",
  },
};
