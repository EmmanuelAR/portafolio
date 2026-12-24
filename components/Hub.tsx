"use client";

import Image from "next/image";
import { useEffect } from "react";
import { hubCopy } from "@/lib/hub";
import { LanguageProvider, useLang, useLinkWithLang, type Lang } from "@/lib/i18n";
import Footer from "./Footer";
import { INTRO_KEY } from "./Loader";
import Marked from "./Marked";
import SiteHeader from "./SiteHeader";
import { MarksProvider } from "./marker/MarksProvider";

function HubInner() {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const c = hubCopy[lang];

  // Whoever comes in through the hub has already met the brand.
  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode */
    }
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <SiteHeader home />
      <main id="contenido" className="shell flex flex-1 flex-col justify-center pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] lg:gap-y-10">
          <Image
            src="/images/emmanuel-retrato.jpg"
            alt={c.photoAlt}
            width={720}
            height={900}
            sizes="(min-width: 1024px) 22rem, 5rem"
            loading="eager"
            fetchPriority="high"
            className="size-20 rounded-card object-cover object-[60%_18%] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-[4/5] lg:size-auto lg:w-full lg:object-center"
          />
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <h1 className="text-h1 font-semibold text-balance lg:text-display">{c.name}</h1>
            <p className="mt-3 max-w-[30ch] text-lead text-ink-2 text-balance sm:mt-5">
              <Marked text={c.lead} draw={false} />
            </p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:col-start-1 lg:row-start-2 lg:self-start">
            {c.doors.map((door) => (
              <li key={door.href}>
                <a
                  href={linkWithLang(door.href)}
                  data-face={door.href === "/asesorias" ? "smile" : "serious"}
                  className="hub-door"
                >
                  <span className="hub-door-intent">{door.intent}</span>
                  <span className="mt-1 text-ink-2">{door.detail}</span>
                  <span aria-hidden className="hub-door-arrow">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <section aria-label={c.proofLabel} className="mt-10 border-t border-line pt-6 sm:mt-14">
          <ul className="grid gap-4 sm:grid-cols-3 sm:gap-8">
            {c.proof.map((item) => (
              <li key={item.value} className="flex items-baseline gap-3 sm:block">
                <span className="w-16 shrink-0 font-mono text-lg sm:block sm:w-auto sm:text-h3">{item.value}</span>
                <span className="text-sm leading-normal text-ink-2 sm:mt-1 sm:block">{item.text}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default function Hub({ lang }: { lang?: Lang }) {
  return (
    <LanguageProvider initialLang={lang}>
      <MarksProvider scope="portfolio" face="calm">
        <HubInner />
      </MarksProvider>
    </LanguageProvider>
  );
}
