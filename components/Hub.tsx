"use client";

import { useEffect, useRef } from "react";
import { LanguageProvider, useLang, useLinkWithLang, type Lang } from "@/lib/i18n";
import { BRAND } from "@/lib/content";
import { hubCopy } from "@/lib/hub";
import { gsap, useGSAP, MOTION_OK, REDUCED } from "@/lib/gsap";
import { INTRO_KEY } from "./Loader";
import { MarksProvider } from "./marker/MarksProvider";
import { FaceLive, MarkCount } from "./brand/FaceLive";
import HeaderBar from "./HeaderBar";

function HubInner() {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const c = hubCopy[lang];
  const root = useRef<HTMLElement>(null);
  const paths = [c.paths.advisories, c.paths.portfolio];

  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode */
    }
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-reveal]",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }
        );
      });
      mm.add(REDUCED, () => {
        gsap.set("[data-reveal]", { opacity: 1, y: 0 });
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true }
  );

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <HeaderBar
        brand={
          <span className="flex min-h-11 items-center gap-2.5" aria-label={BRAND}>
            <FaceLive priority />
            <span className="whitespace-nowrap text-[17px] font-medium tracking-brand">{BRAND}</span>
            <MarkCount />
          </span>
        }
      />

      <main ref={root} className="shell flex min-h-dvh flex-col justify-end pb-16 pt-28 sm:pb-20 lg:pb-24">
        <p data-reveal className="mono-label">
          {c.role}
        </p>
        <h1
          data-reveal
          className="mt-4 max-w-[18ch] text-display font-medium tracking-brand text-balance wrap-anywhere"
        >
          {c.name}
        </h1>
        <p data-reveal className="mt-4 max-w-[28ch] text-lead text-ink/70 text-balance">
          {c.lead}
        </p>

        <div className="mt-14 grid border-t border-ink/10 sm:mt-16 sm:grid-cols-2">
          {paths.map((path) => (
            <a
              key={path.href}
              href={linkWithLang(path.href)}
              data-reveal
              data-face={path.href === "/asesorias" ? "smile" : "serious"}
              className="hub-path group flex flex-col justify-between gap-6 border-b border-ink/10 py-8 transition-colors hover:bg-ink/[0.02] sm:border-b-0 sm:px-8 sm:py-10 sm:first:pl-0 sm:first:border-r sm:last:pr-0"
            >
              <div>
                <p className="mono-label">
                  {path.href === "/asesorias" ? "01" : "02"}
                  <span className="mx-2 text-ink/25">—</span>
                  {path.label}
                </p>
                <p className="mt-4 text-title font-medium tracking-tight-brand text-balance">
                  <span className="hub-mark">{path.label}</span>
                </p>
                <p className="mt-3 max-w-[28ch] text-base text-ink/60 sm:text-lg">{path.blurb}</p>
              </div>
              <span
                aria-hidden
                className="font-mono text-sm tracking-[0.12em] text-ink/40 transition-colors group-hover:text-ink"
              >
                →
              </span>
            </a>
          ))}
        </div>
      </main>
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
