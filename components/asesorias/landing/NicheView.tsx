"use client";

import { useEffect } from "react";
import Link from "next/link";
import { LanguageProvider, useLang, useLinkWithLang } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/asesorias";
import { captureUtm, trackAdvisory } from "@/lib/asesoriaAnalytics";
import { landingCopy, nicheCopy, whatsappMessage, type NicheId } from "@/lib/asesoriaLanding";
import SiteChrome from "../../SiteChrome";
import { FaqList, StartSection } from "./CommercialLanding";

const DISCLAIMER = {
  es: "Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa.",
  en: "Independent service. Not an official service and not affiliated with any company.",
} as const;

function NicheInner({ id }: { id: NicheId }) {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const copy = nicheCopy(lang, id);
  const landing = landingCopy(lang);
  const href = whatsappUrl(whatsappMessage(lang, id));
  const back = lang === "en" ? "All advisory sections" : "Todas las secciones";

  useEffect(() => {
    captureUtm();
  }, []);

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <SiteChrome />
      <main className="shell overflow-x-clip pb-16 pt-28 sm:pb-24 sm:pt-36">
        <Link href={linkWithLang("/asesorias")} className="mono-label text-ink/55 underline underline-offset-4">
          ← {back}
        </Link>
        <div className="mt-16 max-w-[42ch] sm:mt-24">
          <p className="mono-label">{copy.kicker}</p>
          <h1 className="mt-4 text-3xl font-medium leading-tight tracking-brand text-balance sm:text-5xl">{copy.h1}</h1>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-8"
            onClick={() =>
              trackAdvisory(
                "cta_click",
                { button_id: `hero_${id}`, package: "", location: `hero_${id}`, type: "whatsapp" },
                { contact: true }
              )
            }
          >
            {landing.primaryCta}
          </a>
        </div>
        <article className="mt-14 max-w-[36ch]">
          <p className="mono-label">{landing.illustrative}</p>
          <p className="mt-4 text-base leading-relaxed text-ink/80">
            <span className="font-medium text-ink">{lang === "en" ? "Problem" : "Problema"}. </span>
            {copy.problem}
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink/80">
            <span className="font-medium text-ink">{lang === "en" ? "Solution" : "Solución"}. </span>
            {copy.solution}
          </p>
        </article>
        <StartSection
          copy={landing}
          primaryHref={href}
          exploratoryHref={whatsappUrl(whatsappMessage(lang, "exploratory"))}
          location={id}
        />
        <section id="faq" className="py-16 sm:py-24">
          <h2 className="max-w-[18ch] text-3xl font-medium tracking-tight-brand sm:text-5xl">{landing.faqTitle}</h2>
          <div className="mt-10">
            <FaqList items={landing.faq} />
          </div>
        </section>
        <div className="pb-8">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={() =>
              trackAdvisory(
                "cta_click",
                { button_id: `niche_${id}`, package: "", location: id, type: "whatsapp" },
                { contact: true }
              )
            }
          >
            {landing.primaryCta}
          </a>
        </div>
        <p className="mt-16 max-w-[65ch] text-sm leading-relaxed text-ink/45">{DISCLAIMER[lang]}</p>
        <Link href="/material" rel="nofollow" className="mt-6 inline-block text-sm text-ink/45 underline underline-offset-4">
          Material
        </Link>
      </main>
    </div>
  );
}

export default function NicheView({ id, lang }: { id: NicheId; lang?: "es" | "en" }) {
  return (
    <LanguageProvider initialLang={lang}>
      <NicheInner id={id} />
    </LanguageProvider>
  );
}
