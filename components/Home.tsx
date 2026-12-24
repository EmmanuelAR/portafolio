"use client";

import { useCallback, useEffect, useState } from "react";
import { content } from "@/lib/content";
import { LanguageProvider, useLang, type Lang } from "@/lib/i18n";
import type { ContributionData } from "@/lib/github";
import { MarksProvider, useMarks } from "./marker/MarksProvider";
import Loader, { INTRO_KEY } from "./Loader";
import SiteHeader from "./SiteHeader";
import Hero from "./Hero";
import Now from "./Now";
import About from "./About";
import Work from "./Work";
import GitHubGrid from "./GitHubGrid";
import Experience from "./Experience";
import Skills from "./Skills";
import Talk from "./Talk";
import Footer from "./Footer";
import CVModal from "./CVModal";
import MotionRoot from "./MotionRoot";

function restartBlocked(): boolean {
  if (document.querySelector("dialog[open]")) return true;
  const menu = document.querySelector('[aria-controls="mobile-nav"]');
  return menu instanceof HTMLElement && menu.getAttribute("aria-expanded") === "true";
}

function HomeInner({ contributions }: { contributions: ContributionData }) {
  const { clear } = useMarks();
  const { lang } = useLang();
  const { nav } = content[lang];
  const [epoch, setEpoch] = useState(0);

  const restart = useCallback(() => {
    clear();
    try {
      sessionStorage.removeItem(INTRO_KEY);
    } catch {
      /* private mode */
    }
    document.documentElement.classList.add("intro");
    window.scrollTo({ top: 0, behavior: "auto" });
    setEpoch((value) => value + 1);
  }, [clear]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.metaKey || event.ctrlKey || event.altKey) return;
      if (restartBlocked()) return;
      restart();
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest("[data-restart]")) return;
      event.preventDefault();
      restart();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [restart]);

  return (
    <>
      <CVModal />
      <div id="top" key={epoch}>
        <Loader />
        <SiteHeader
          sections={[
            { id: "about", label: nav.about },
            { id: "work", label: nav.work },
            { id: "talk", label: nav.talk },
          ]}
          onCv={() => window.dispatchEvent(new CustomEvent("open-cv"))}
        />
        <MotionRoot>
          <main id="contenido">
            <Hero />
            <Now />
            <About />
            <Work />
            <GitHubGrid data={contributions} />
            <Experience />
            <Skills />
            <Talk />
          </main>
          <Footer />
        </MotionRoot>
      </div>
    </>
  );
}

export default function Home({
  contributions,
  lang,
}: {
  contributions: ContributionData;
  lang?: Lang;
}) {
  return (
    <LanguageProvider initialLang={lang}>
      <MarksProvider scope="portfolio" face="calm">
        <HomeInner contributions={contributions} />
      </MarksProvider>
    </LanguageProvider>
  );
}
