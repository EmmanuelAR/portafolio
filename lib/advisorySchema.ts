import type { Lang } from "./i18n";
import { getAdvisories, landingCopy } from "./asesorias";
import { advisoryCanonicalPath } from "./advisoryRouting";
import { NAME } from "./content";
import { pageUrl } from "./meta";
import { SITE_URL } from "./site";

const LANDING_SLUG = "el-empleado-que-no-se-cansa";

const serviceCopy = {
  es: {
    name: "El empleado que no se cansa",
    serviceType: "Asesoría de automatización con inteligencia artificial",
    description:
      "Asesoría para emprendedores: diagnóstico previo de los pain points y de lo que se puede optimizar con Grok Bot, sesión personalizada con las horas que se necesiten para explicar la herramienta, dar un norte y crear la base de cada bot, y soporte de Emmanuel de por vida.",
  },
  en: {
    name: "The employee who never gets tired",
    serviceType: "AI automation advisory",
    description:
      "Advisory for entrepreneurs: a prior diagnosis of the pain points and what can be optimized with Grok Bot, a tailored session for as many hours as it takes to explain the tool, set a direction, and build the base of each bot, and lifetime support from Emmanuel.",
  },
} as const;

export function serviceJsonLd(
  slug: string,
  lang: Lang,
  advisories: readonly { slug: string }[] = getAdvisories()
) {
  if (slug !== LANDING_SLUG) return null;
  const copy = serviceCopy[lang];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: copy.name,
    serviceType: copy.serviceType,
    description: copy.description,
    provider: {
      "@type": "Person",
      name: NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "Costa Rica",
    },
    url: pageUrl(advisoryCanonicalPath(advisories, slug), lang),
  };
}

export function faqPageJsonLd(slug: string, lang: Lang) {
  if (slug !== LANDING_SLUG) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: landingCopy[lang].faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
