"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { REDUCED } from "@/lib/gsap";
import { titleMarkup } from "@/lib/titleMark";
import { whatsappUrl } from "@/lib/asesorias";
import { whatsappMessage, type LandingCopy, type MessageKey } from "@/lib/asesoriaLanding";
import type { Lang } from "@/lib/i18n";
import { trackAdvisory } from "@/lib/asesoriaAnalytics";
import Marked from "@/components/Marked";

const CTA = "btn btn-cta w-full sm:w-auto";

type Pack = LandingCopy["packages"][number];

export default function PackagesSection({
  copy,
  lang,
}: {
  copy: LandingCopy;
  lang: Lang;
}) {
  const grid = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia after hydration
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reduced shows cards immediately
      setInView(true);
      return;
    }
    const node = grid.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setInView(true);
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  const discoveryHref = whatsappUrl(whatsappMessage(lang, "discovery"));

  return (
    <>
      <h2 className="max-w-[16ch] text-3xl font-semibold leading-[1.18] tracking-tight-brand text-balance sm:text-5xl sm:leading-[1.14]">
        <Marked text={titleMarkup(copy.packagesTitle)} />
      </h2>
      <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-secondary">{copy.packagesNote}</p>
      <a
        href={discoveryHref}
        className="mono-label mt-4 inline-flex min-h-11 items-center no-underline"
        onClick={() =>
          trackAdvisory("cta_click", {
            button_id: "pkg_discovery_hint",
            package: "discovery",
            location: "paquetes",
            type: "whatsapp",
          })
        }
      >
        {copy.packagesHint}
      </a>

      <div
        ref={grid}
        className="pkg-grid mt-10 grid gap-8 sm:mt-14 sm:grid-cols-2 sm:gap-8 xl:grid-cols-4 xl:items-stretch xl:gap-8"
      >
        {copy.packages.map((pack, index) => {
          const featured = "recommended" in pack && Boolean(pack.recommended);
          return (
            <PackageCard
              key={pack.id}
              pack={pack}
              index={index}
              featured={featured}
              inView={inView}
              reduced={reduced}
              copy={copy}
              lang={lang}
            />
          );
        })}
      </div>
    </>
  );
}

function PackageCard({
  pack,
  index,
  featured,
  inView,
  reduced,
  copy,
  lang,
}: {
  pack: Pack;
  index: number;
  featured: boolean;
  inView: boolean;
  reduced: boolean;
  copy: LandingCopy;
  lang: Lang;
}) {
  const card = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 40, on: false });

  const onMove = (clientX: number, clientY: number) => {
    if (reduced) return;
    const node = card.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    setSpot({
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100,
      on: true,
    });
  };

  const num = String(index + 1).padStart(2, "0");
  const href = whatsappUrl(whatsappMessage(lang, pack.message as MessageKey));

  return (
    <div
      id={`pkg-${pack.id}`}
      className={`pkg-card-wrap${featured ? " is-featured" : ""}${inView ? " is-in" : ""}`}
      style={{ "--pkg-delay": reduced ? "0ms" : `${index * 90}ms` } as CSSProperties}
    >
      {featured ? <p className="pkg-badge">{copy.recommended}</p> : null}
      <article
        ref={card}
        className={`pkg-card relative flex h-full flex-col${featured ? " is-featured" : ""}`}
        style={
          {
            "--spot-x": `${spot.x}%`,
            "--spot-y": `${spot.y}%`,
            ...(spot.on ? { "--spot-opacity": "1" } : { "--spot-opacity": "0" }),
          } as CSSProperties
        }
        onPointerMove={(event) => onMove(event.clientX, event.clientY)}
        onPointerLeave={() => setSpot((s) => ({ ...s, on: false }))}
        onFocus={() => setSpot((s) => ({ ...s, on: true, x: 50, y: 30 }))}
        onBlur={() => setSpot((s) => ({ ...s, on: false }))}
      >
        {featured ? <span className="pkg-border-beam" aria-hidden /> : null}

        <div className="pkg-card-inner relative z-[1] flex h-full flex-col">
          <p className="pkg-num mono-label relative" aria-hidden>
            {num}
          </p>
          <h3 className="mt-4 text-xl font-medium tracking-tight-brand">{pack.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-secondary">{pack.format}</p>
          <p className="mt-5 text-sm leading-relaxed text-secondary">
            <span className="font-medium text-ink">{copy.forWhomLabel}. </span>
            {pack.forWhom}
          </p>

          <p className="mt-8 text-sm font-medium">{copy.includesLabel}</p>
          <ul className="mt-4 space-y-3">
            {pack.includes.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-secondary">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-10">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${CTA} !w-full${featured && !reduced ? " pkg-shimmer" : ""}`}
              onClick={() =>
                trackAdvisory(
                  "cta_click",
                  {
                    button_id: `pkg_${pack.id}`,
                    package: pack.id,
                    location: `pkg_${pack.id}`,
                    type: "whatsapp",
                  },
                  { contact: true }
                )
              }
            >
              {pack.cta}
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      className="mt-0.5 size-4 shrink-0 text-[var(--asesoria-cta-ink)]"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
    >
      <circle cx="8" cy="8" r="7" fill="var(--asesoria-cta)" />
      <path
        d="M4.75 8.25 6.9 10.4 11.25 5.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
