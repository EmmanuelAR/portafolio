"use client";

import { useEffect, useRef } from "react";
import { LanguageProvider, useLang, useLinkWithLang, type Lang } from "@/lib/i18n";
import { BRAND } from "@/lib/content";
import { hubCopy } from "@/lib/hub";
import { gsap, useGSAP, MOTION_OK, REDUCED } from "@/lib/gsap";
import { INTRO_KEY } from "./Loader";
import { MarksProvider } from "./marker/MarksProvider";
import { FaceLive } from "./brand/FaceLive";
import HeaderBar from "./HeaderBar";

function HubInner() {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const c = hubCopy[lang];
  const root = useRef<HTMLElement>(null);
  const paths = [c.paths.advisories, c.paths.portfolio];
  const nameWords = c.name.split(/\s+/).filter(Boolean);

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
        const words = gsap.utils.toArray<HTMLElement>("[data-hub-word]");
        const fades = gsap.utils.toArray<HTMLElement>("[data-hub-fade]");
        const cards = gsap.utils.toArray<HTMLElement>("[data-hub-card]");

        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
        tl.fromTo(
          words,
          { opacity: 0, filter: "blur(10px)" },
          { opacity: 1, filter: "blur(0px)", duration: 0.55, stagger: 0.12 },
          0.05
        );
        tl.fromTo(
          fades,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 },
          "-=0.15"
        );
        tl.fromTo(
          cards,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 },
          "-=0.1"
        );
      });
      mm.add(REDUCED, () => {
        gsap.set("[data-hub-word], [data-hub-fade], [data-hub-card]", {
          opacity: 1,
          y: 0,
          filter: "none",
          clearProps: "filter",
        });
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true }
  );

  return (
    <div className="hub relative min-h-dvh bg-paper text-ink">
      <div className="hub-dots" aria-hidden />
      <HeaderBar
        brand={
          <span className="flex min-h-11 items-center gap-2.5" aria-label={BRAND}>
            <FaceLive priority />
            <span className="whitespace-nowrap text-[17px] font-medium tracking-brand">{BRAND}</span>
          </span>
        }
      />

      <main ref={root} className="shell relative flex min-h-dvh flex-col justify-end pb-16 pt-28 sm:pb-20 lg:pb-24">
        <p data-hub-fade className="mono-label">
          {c.role}
        </p>
        <h1 className="mt-4 max-w-[18ch] text-display font-medium tracking-brand text-balance wrap-anywhere">
          {nameWords.map((word, index) => (
            <span key={`${word}-${index}`} data-hub-word className="hub-blur-word">
              {word}
              {index < nameWords.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </h1>
        <p data-hub-fade className="mt-4 max-w-[28ch] text-lead text-ink/70 text-balance">
          {c.lead}
        </p>

        <div className="hub-paths mt-16 grid gap-4 sm:mt-24 sm:grid-cols-2 sm:gap-6">
          {paths.map((path, index) => {
            const num = index === 0 ? "01" : "02";
            return (
              <a
                key={path.href}
                href={linkWithLang(path.href)}
                data-hub-card
                data-face={path.href === "/asesorias" ? "smile" : "serious"}
                className="hub-path group relative flex flex-col justify-between gap-8 overflow-hidden focus-visible:z-10"
              >
                <span className="hub-path-num" aria-hidden>
                  {num}
                </span>
                <div>
                  <p className="hub-path-kicker mono-label">
                    {num}
                    <span className="mx-2 opacity-40">—</span>
                    {path.label}
                  </p>
                  <p className="hub-path-title mt-4 text-title font-medium tracking-tight-brand text-balance">
                    <span className="hub-mark">{path.label}</span>
                  </p>
                  <p className="hub-path-blurb mt-3 max-w-[28ch] text-base sm:text-lg">{path.blurb}</p>
                </div>
                <span aria-hidden className="hub-path-arrow font-mono text-sm tracking-[0.12em]">
                  →
                </span>
              </a>
            );
          })}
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
