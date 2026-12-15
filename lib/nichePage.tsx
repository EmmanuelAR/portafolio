import type { Metadata } from "next";
import NicheView from "@/components/asesorias/landing/NicheView";
import { nicheFaqJsonLd, nicheJsonLd } from "@/lib/advisorySchema";
import { nicheCopy, type NicheId } from "@/lib/asesoriaLanding";
import { NAME } from "@/lib/content";
import { langFromSearchParams, localizedPageMeta, type PageSearchParams } from "@/lib/meta";
import { SITE_URL } from "@/lib/site";

const KEYWORDS =
  "automatización de negocios Costa Rica, inteligencia artificial para empresas Costa Rica, consultoría de inteligencia artificial, automatización de WhatsApp para negocios, implementación de IA para pymes";

export async function nicheMetadata(id: NicheId, searchParams: PageSearchParams): Promise<Metadata> {
  const lang = langFromSearchParams(await searchParams);
  const copy = nicheCopy(lang, id);
  const meta = localizedPageMeta({
    path: `/asesorias/${id}`,
    lang,
    title: copy.metaTitle,
    description: copy.metaDescription,
    imageAlt: `${copy.title} — ${NAME}`,
  });
  const image = {
    url: `${SITE_URL}/asesorias/opengraph-image${lang === "en" ? "?lang=en" : ""}`,
    width: 1200,
    height: 630,
    alt: `${copy.title} — ${NAME}`,
  };
  return {
    ...meta,
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    keywords: KEYWORDS,
    openGraph: { ...meta.openGraph, images: [image] },
    twitter: { ...meta.twitter, images: image },
  };
}

export async function NichePage({ id, searchParams }: { id: NicheId; searchParams: PageSearchParams }) {
  const lang = langFromSearchParams(await searchParams);
  const service = nicheJsonLd(id, lang);
  const faq = nicheFaqJsonLd(lang);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <NicheView id={id} lang={lang} />
    </>
  );
}
