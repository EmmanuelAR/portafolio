"use client";

import { content } from "@/lib/content";
import { useLang, useAlternateUrl } from "@/lib/i18n";
import NavPillGroup from "./NavPillGroup";

/**
 * Real links so the choice is in the URL (`?lang=en` or a bare path).
 * Each control fills the 44px bar so a tap on the row hits the link.
 */
export default function LanguageSwitch() {
  const { lang } = useLang();
  const { esUrl, enUrl } = useAlternateUrl();
  const link =
    "relative z-[1] inline-flex h-11 items-center rounded-full px-2.5 transition-colors hover:text-ink";

  return (
    <nav
      aria-label={content[lang].nav.language}
      className="inline-flex h-11 items-center justify-center font-mono text-xs tracking-[0.12em]"
    >
      <NavPillGroup activeId={lang} className="inline-flex h-11 items-center">
        <a
          href={enUrl}
          data-pill-id="en"
          aria-current={lang === "en" ? "true" : undefined}
          className={`${link} ${lang === "en" ? "text-ink" : "text-ink-2"}`}
        >
          en
        </a>
        <span className="relative z-[1] mx-0.5 text-ink-3" aria-hidden="true">
          /
        </span>
        <a
          href={esUrl}
          data-pill-id="es"
          aria-current={lang === "es" ? "true" : undefined}
          className={`${link} ${lang === "es" ? "text-ink" : "text-ink-2"}`}
        >
          es
        </a>
      </NavPillGroup>
    </nav>
  );
}
