"use client";

import { content } from "@/lib/content";
import { LanguageProvider, useLang, type Lang } from "@/lib/i18n";
import type { ContributionData } from "@/lib/github";
import { MarksProvider } from "./marker/MarksProvider";
import Loader from "./Loader";
import SiteHeader from "./SiteHeader";
import Hero from "./Hero";
import Now from "./Now";
import About from "./About";
import Work from "./Work";
import GitHubGrid from "./GitHubGrid";
import Story from "./Story";
import Skills from "./Skills";
import Talk from "./Talk";
import Footer from "./Footer";
import CVModal from "./CVModal";
import MotionRoot from "./MotionRoot";

function HomeInner({ contributions }: { contributions: ContributionData }) {
  const { lang } = useLang();
  const { nav } = content[lang];

  return (
    <>
      <CVModal />
      <div id="top">
        <Loader />
        <SiteHeader
          sections={[
            { id: "work", label: nav.work },
            { id: "about", label: nav.about },
            { id: "talk", label: nav.talk },
          ]}
          onCv={() => window.dispatchEvent(new CustomEvent("open-cv"))}
        />
        <MotionRoot>
          <main id="contenido">
            <Hero />
            <Work />
            <About />
            <Now />
            <Story />
            <Skills />
            <GitHubGrid data={contributions} />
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
