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
      "Asesoría para emprendedores: diagnóstico previo de lo que te quita tiempo, una sesión de unos 90 minutos donde te enseño a usar Grok Bot y salís con tus primeras tareas funcionando, y 7 días de dudas por WhatsApp.",
  },
  en: {
    name: "The employee who never gets tired",
    serviceType: "AI automation advisory",
    description:
      "Advisory for entrepreneurs: a prior diagnosis of what takes your time, a session of about 90 minutes where I teach you to use Grok Bot and you leave with your first tasks running, and 7 days of questions on WhatsApp.",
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
