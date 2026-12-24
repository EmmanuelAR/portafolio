"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { LandingCopy } from "@/lib/asesoriaLanding";
import type { Lang } from "@/lib/i18n";
import { REDUCED } from "@/lib/gsap";
import { trackAdvisory } from "@/lib/asesoriaAnalytics";
import { TITLE_MARKS } from "@/lib/titleMark";
import { DotPattern } from "@/components/ui/dot-pattern";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ShimmerButton } from "@/components/ui/shimmer-button";

const CALL_NOTE: Record<Lang, string> = {
  es: "Llamada de 15 min · Gratis",
  en: "15-min call · Free",
};

const FOOTER: Record<
  Lang,
  { copyright: string; material: string; whatsapp: string; top: string }
> = {
  es: {
    copyright: "© 2026 Emmanuel Agüero Rojas",
    material: "Material",
    whatsapp: "WhatsApp",
    top: "Volver arriba ↑",
  },
  en: {
    copyright: "© 2026 Emmanuel Agüero Rojas",
    material: "Material",
    whatsapp: "WhatsApp",
    top: "Back to top ↑",
  },
};

export default function FinalCtaSection({
  copy,
  lang,
  disclaimers,
  callHref,
  whatsappHref,
}: {
  copy: LandingCopy;
  lang: Lang;
  disclaimers: string[];
  /** The button promises the free 15-minute call, so it opens that message. */
  callHref: string;
  whatsappHref: string;
}) {
  const section = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);
  const [dotOk, setDotOk] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 40, on: false });
  const labels = FOOTER[lang];
  const highlightWord = TITLE_MARKS[copy.finalTitle];

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia after hydration
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const sync = () =>
      setDotOk(
        !window.matchMedia(REDUCED).matches &&
          window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches
      );
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  useEffect(() => {
    const node = section.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        trackAdvisory("section_view", {
          section: "cta-final",
          button_id: "cta-final",
          location: "cta-final",
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const onMove = (clientX: number, clientY: number) => {
    if (!dotOk) return;
    const node = section.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    setSpot({
      x: ((clientX - rect.left) / Math.max(rect.width, 1)) * 100,
      y: ((clientY - rect.top) / Math.max(rect.height, 1)) * 100,
      on: true,
    });
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section
      ref={section}
      id="cta-final"
      className="band-ink final-cta relative overflow-hidden"
      onPointerMove={(e) => onMove(e.clientX, e.clientY)}
      onPointerLeave={() => setSpot((s) => ({ ...s, on: false }))}
    >
      {!reduced ? <DotPattern spotlight={dotOk ? spot : undefined} className="final-cta-dots" /> : null}

      <div className="shell relative z-[1] py-20 sm:py-32 lg:py-40">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-x-10 xl:gap-x-14">
          <div className="min-w-0">
            <p className="mono-label">{copy.finalKicker}</p>
            <ScrollReveal
              as="h2"
              className="mt-4 max-w-[16ch] text-3xl font-semibold leading-[1.18] tracking-tight-brand text-balance sm:text-5xl sm:leading-[1.14]"
              highlightWord={highlightWord}
              reduced={reduced}
            >
              {copy.finalTitle}
            </ScrollReveal>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-secondary">{copy.finalBody}</p>
          </div>

          <div
            id="cta-final-action"
            className="final-cta-action mt-8 w-full scroll-mt-28 sm:w-auto lg:mt-0 lg:justify-self-end"
          >
            <ShimmerButton
              href={callHref}
              target="_blank"
              rel="noopener noreferrer"
              reduced={reduced}
              className="w-full sm:w-auto"
              onClick={() =>
                trackAdvisory(
                  "cta_click",
                  {
                    button_id: "final_primary",
                    package: "",
                    location: "final",
                    type: "whatsapp",
                  },
                  { contact: true }
                )
              }
            >
              {copy.primaryCta}
            </ShimmerButton>
            <p className="mt-3 text-sm leading-relaxed text-quiet lg:max-w-[22ch]">
              {CALL_NOTE[lang]}
            </p>
          </div>
        </div>

        <ul className="final-cta-notes mt-16 max-w-[65ch] space-y-2.5 border-t border-[color-mix(in_srgb,white_14%,transparent)] pt-8 text-xs leading-relaxed text-quiet sm:text-[0.8125rem]">
          {disclaimers.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <div className="final-cta-bar mt-10 flex flex-col gap-4 border-t border-[color-mix(in_srgb,white_14%,transparent)] pt-6 text-sm text-quiet sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="min-w-0">{labels.copyright}</p>
          <nav
            aria-label={lang === "es" ? "Enlaces del pie" : "Footer links"}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2"
          >
            <Link
              href="/material"
              rel="nofollow"
              className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4 transition-colors hover:text-[var(--asesoria-on-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {labels.material}
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4 transition-colors hover:text-[var(--asesoria-on-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={() =>
                trackAdvisory(
                  "cta_click",
                  {
                    button_id: "final_footer_whatsapp",
                    package: "",
                    location: "final_footer",
                    type: "whatsapp",
                  },
                  { contact: true }
                )
              }
            >
              {labels.whatsapp}
            </a>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center text-left underline underline-offset-4 transition-colors hover:text-[var(--asesoria-on-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={scrollTop}
            >
              {labels.top}
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}
