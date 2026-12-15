"use client";

import { useEffect } from "react";
import Link from "next/link";
import { LanguageProvider, useLang, useLinkWithLang } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/asesorias";
import { captureUtm, trackAdvisory } from "@/lib/asesoriaAnalytics";
import {
  DEMO_MEDIA_SRC,
  nicheCopy,
  whatsappMessage,
  type NicheId,
} from "@/lib/asesoriaLanding";
import SiteChrome from "../../SiteChrome";
import MediaSlot from "./MediaSlot";

const DISCLAIMER = {
  es: "Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa.",
  en: "Independent service. Not an official service and not affiliated with any company.",
} as const;

function NicheInner({ id }: { id: NicheId }) {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const copy = nicheCopy(lang, id);
  const href = whatsappUrl(whatsappMessage(lang, id));
  const cta = lang === "en" ? "I want to automate my business" : "Quiero automatizar mi negocio";
  const back = lang === "en" ? "All advisory sections" : "Todas las secciones";

  useEffect(() => {
    captureUtm();
  }, []);

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <SiteChrome />
      <main className="shell overflow-x-clip pb-24 pt-28 sm:pb-32 sm:pt-32">
        <Link href={linkWithLang("/asesorias")} className="mono-label text-ink/55 underline underline-offset-4">
          ← {back}
        </Link>
        <p className="mono-label mt-6">{copy.kicker}</p>
        <h1 className="mt-3 max-w-[18ch] text-3xl font-medium leading-tight tracking-brand text-balance sm:text-5xl">
          {copy.h1}
        </h1>
        <p className="mt-4 max-w-[48ch] text-lg leading-snug text-ink/80">{copy.body}</p>
        <p className="mono-label mt-6">{lang === "en" ? "Illustrative example" : "Ejemplo ilustrativo"}</p>
        <div className="mt-4 max-w-xl">
          <MediaSlot
            src={DEMO_MEDIA_SRC[id]}
            label={lang === "en" ? "Sequence to be recorded. There are no real captures yet." : "Secuencia por grabar. Todavía no hay capturas reales."}
            kind="sequence"
          />
        </div>
        <ul className="mt-6 max-w-[46ch] space-y-3 text-lg leading-snug text-ink/80">
          {copy.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 w-full max-w-sm">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full"
            onClick={() =>
              trackAdvisory(
                "cta_click",
                { button_id: `niche_${id}`, package: "", location: id, type: "whatsapp" },
                { contact: true }
              )
            }
          >
            {cta}
          </a>
        </div>
        <p className="mt-10 max-w-[52ch] text-sm leading-relaxed text-ink/45">{DISCLAIMER[lang]}</p>
        <Link
          href="/material"
          rel="nofollow"
          className="mt-6 inline-block text-sm text-ink/45 underline underline-offset-4"
        >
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
