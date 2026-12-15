import type { Lang } from "./i18n";
import { getAdvisories, type Advisory } from "./asesorias";
import { landingCopy, nicheCopy, type NicheId } from "./asesoriaLanding";
import { advisoryCanonicalPath } from "./advisoryRouting";
import { NAME } from "./content";
import { pageUrl } from "./meta";
import { SITE_URL } from "./site";

const LANDING_SLUG = "el-empleado-que-no-se-cansa";

const serviceCopy = {
  es: {
    name: "Automatización e inteligencia artificial para negocios",
    serviceType: "Consultoría de inteligencia artificial",
    description:
      "Te ayudamos a identificar e implementar automatización e inteligencia artificial para pymes, emprendedores y profesionales independientes en Costa Rica. Incluye diagnóstico, una sesión de 90 minutos y 7 días de acompañamiento por WhatsApp. El alcance depende del paquete.",
  },
  en: {
    name: "Automation and artificial intelligence for businesses",
    serviceType: "Artificial intelligence consulting",
    description:
      "We help you identify and implement automation and artificial intelligence for small businesses, entrepreneurs, and independent professionals in Costa Rica. It includes a diagnosis, a 90-minute session, and 7 days of WhatsApp accompaniment. The scope depends on the package.",
  },
} as const;

function professionalService(name: string, serviceType: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name,
    serviceType,
    description,
    provider: {
      "@type": "Person",
      name: NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "Costa Rica",
    },
    url,
  };
}

export function serviceJsonLd(
  slug: string,
  lang: Lang,
  advisories: readonly { slug: string }[] = getAdvisories()
) {
  if (slug !== LANDING_SLUG) return null;
  const copy = serviceCopy[lang];
  return professionalService(
    copy.name,
    copy.serviceType,
    copy.description,
    pageUrl(advisoryCanonicalPath(advisories, slug), lang)
  );
}

function faqPage(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage" as const,
    mainEntity: landingCopy(lang).faq.map((item) => ({
      "@type": "Question" as const,
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: item.answer,
      },
    })),
  };
}

export function faqPageJsonLd(slug: string, lang: Lang) {
  if (slug !== LANDING_SLUG) return null;
  return faqPage(lang);
}

/** Same questions the niche page renders from `landingCopy`. */
export function nicheFaqJsonLd(lang: Lang) {
  return faqPage(lang);
}

export function nicheJsonLd(id: NicheId, lang: Lang) {
  const copy = nicheCopy(lang, id);
  return professionalService(copy.title, copy.kicker, copy.metaDescription, pageUrl(`/asesorias/${id}`, lang));
}

export type { Advisory };
