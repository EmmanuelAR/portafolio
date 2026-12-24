import type { Metadata, Viewport } from "next";
import { asesoriasIndexMeta } from "./advisoryRouting";
import { getAdvisories } from "./asesorias";
import { NAME, X_HANDLE } from "./content";
import type { Lang } from "./i18n";
import {
  asesoriasPageKeywords,
  hubMeta,
  localizedPageMeta,
  pageAlternates,
  pageImageAlt,
  pageUrl,
  portafolioMeta,
} from "./meta";
import { SITE_NAME, SITE_URL } from "./site";

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Defaults for every page under one language's root layout. */
export function rootMetadata(lang: Lang): Metadata {
  const defaults = hubMeta[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: defaults.title,
    description: defaults.description,
    applicationName: SITE_NAME,
    authors: [{ name: NAME, url: SITE_URL }],
    creator: NAME,
    keywords: [
      "emmanuel agüero",
      "emmanuel agüero rojas",
      "founder",
      "software engineer",
      "costa rica",
      "asesorías",
      "automation",
      "cavos",
      "framezz",
      "starknet",
      "web3",
      "fintech",
      "backend",
    ],
    alternates: pageAlternates("/", lang),
    openGraph: {
      type: "profile",
      url: pageUrl("/", lang),
      siteName: SITE_NAME,
      title: defaults.title,
      description: defaults.description,
      locale: lang === "en" ? "en_US" : "es_CR",
      alternateLocale: [lang === "en" ? "es_CR" : "en_US"],
      firstName: "Emmanuel",
      lastName: "Agüero Rojas",
      username: X_HANDLE,
    },
    twitter: {
      card: "summary_large_image",
      site: `@${X_HANDLE}`,
      creator: `@${X_HANDLE}`,
      title: defaults.title,
      description: defaults.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export function homeMetadata(lang: Lang): Metadata {
  return localizedPageMeta({
    path: "/",
    lang,
    ...hubMeta[lang],
    imageAlt: pageImageAlt.home[lang],
  });
}

export function portafolioMetadata(lang: Lang): Metadata {
  return localizedPageMeta({
    path: "/portafolio",
    lang,
    ...portafolioMeta[lang],
    imageAlt: pageImageAlt.portafolio[lang],
  });
}

export function asesoriasMetadata(lang: Lang): Metadata {
  const { title, description } = asesoriasIndexMeta(getAdvisories(), lang);
  const imageAlt =
    lang === "en"
      ? "Business automation with AI in Costa Rica — Emmanuel Agüero Rojas"
      : "Automatización de negocios con IA en Costa Rica — Emmanuel Agüero Rojas";
  return {
    ...localizedPageMeta({ path: "/asesorias", lang, title, description, imageAlt }),
    // absolute ignores a parent title.template. The layout has none today;
    // this keeps the landing title from gaining a second suffix later.
    title: { absolute: title },
    keywords: asesoriasPageKeywords,
  };
}
