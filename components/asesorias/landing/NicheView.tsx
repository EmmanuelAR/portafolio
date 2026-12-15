"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LanguageProvider, useLang, useLinkWithLang } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/asesorias";
import { captureUtm, readUtm, trackAdvisory } from "@/lib/asesoriaAnalytics";
import {
  landingCopy,
  nicheCopy,
  whatsappMessageForSource,
  type NicheId,
} from "@/lib/asesoriaLanding";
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
  const [utmSource, setUtmSource] = useState("");
  const href = whatsappUrl(whatsappMessageForSource(lang, id, utmSource));
  const back = lang === "en" ? "All advisory sections" : "Todas las secciones";

  useEffect(() => {
    captureUtm();
    const source = readUtm().utm_source ?? "";
    // The visit's query string is not available while rendering the server HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the URL after hydration
    if (source) setUtmSource(source);
  }, []);

  return (
    <div className="asesorias min-h-dvh bg-paper text-ink">
      <SiteChrome />
      <main className="overflow-x-clip">
        <section className="band-paper">
          <div className="shell pb-20 pt-28 sm:pb-32 sm:pt-36 lg:pb-40">
            <Link
              href={linkWithLang("/asesorias")}
              className="mono-label inline-flex min-h-11 items-center no-underline"
            >
              ← {back}
            </Link>
            <div className="mt-16 max-w-[42ch] sm:mt-24">
              <p className="mono-label">{copy.kicker}</p>
              <h1 className="mt-4 text-3xl font-medium leading-tight tracking-brand text-balance sm:text-5xl">
                {copy.h1}
              </h1>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cta mt-8 w-full sm:w-auto"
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
          </div>
        </section>
        <StartSection
          copy={landing}
          exploratoryHref={whatsappUrl(whatsappMessageForSource(lang, "exploratory", utmSource))}
          location={id}
          tone="mist"
        />
        <section id="faq" className="band-paper">
          <div className="shell py-20 sm:py-32 lg:py-40">
            <div className="lg:grid lg:grid-cols-[minmax(14rem,22rem)_minmax(0,1fr)] lg:items-start lg:gap-x-16 xl:gap-x-24">
              <h2 className="max-w-[16ch] text-3xl font-medium tracking-tight-brand sm:text-5xl">{landing.faqTitle}</h2>
              <div className="mt-10 lg:mt-0">
                <FaqList items={landing.faq} />
              </div>
            </div>
          </div>
        </section>
        <section className="band-mist">
          <div className="shell py-20 sm:py-32 lg:py-40">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cta w-full sm:w-auto"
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
            <p className="mt-16 max-w-[65ch] text-sm leading-relaxed text-quiet">{DISCLAIMER[lang]}</p>
            <Link
              href="/material"
              rel="nofollow"
              className="mt-4 inline-flex min-h-11 min-w-11 items-center text-sm text-quiet underline underline-offset-4"
            >
              Material
            </Link>
          </div>
        </section>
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
