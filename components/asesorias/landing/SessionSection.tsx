"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { REDUCED } from "@/lib/gsap";
import { titleMarkup } from "@/lib/titleMark";
import type { LandingCopy } from "@/lib/asesoriaLanding";
import type { Lang } from "@/lib/i18n";
import { trackAdvisory } from "@/lib/asesoriaAnalytics";
import Marked from "@/components/Marked";

const CTA = "btn btn-cta w-full sm:w-auto";

const STEP_ICONS = ["search", "clock", "bolt", "chat", "arrow"] as const;

const CHIPS: Record<Lang, string[]> = {
  es: ["90 min", "7 días por WhatsApp", "8:00 a. m.–10:00 p. m. CR"],
  en: ["90 min", "7 days on WhatsApp", "8:00 a.m.–10:00 p.m. CR"],
};

export default function SessionSection({
  copy,
  lang,
  ctaHref,
}: {
  copy: LandingCopy;
  lang: Lang;
  ctaHref: string;
}) {
  const timeline = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState<boolean[]>(() => copy.includes.map(() => false));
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
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reduced shows full timeline
      setProgress(1);
      setVisible(copy.includes.map(() => true));
      return;
    }

    const root = timeline.current;
    if (!root) return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-session-step]"));

    const onScroll = () => {
      const rect = root.getBoundingClientRect();
      const view = window.innerHeight;
      const start = view * 0.75;
      const end = view * 0.25;
      const raw = (start - rect.top) / (rect.height + start - end);
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          setVisible((prev) => {
            const next = [...prev];
            for (const entry of entries) {
              if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
              const index = Number(entry.target.dataset.sessionStep);
              if (!Number.isNaN(index)) next[index] = true;
            }
            return next;
          });
        },
        { threshold: 0.35, rootMargin: "0px 0px -8% 0px" }
      );
      for (const step of steps) observer.observe(step);
    } else {
      setVisible(copy.includes.map(() => true));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
    };
  }, [copy.includes, reduced]);

  const scrollToSetup = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById("pkg-setup")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  };

  return (
    <div className="lg:grid lg:grid-cols-[minmax(14rem,22rem)_minmax(0,1fr)] lg:items-start lg:gap-x-16 xl:gap-x-24">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="max-w-[16ch] text-3xl font-semibold leading-[1.18] tracking-tight-brand text-balance sm:text-5xl sm:leading-[1.14]">
          <Marked text={titleMarkup(copy.sessionTitle)} />
        </h2>
        <p className="mt-5 max-w-[32ch] text-lg leading-relaxed text-secondary">{copy.sessionIntro}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {CHIPS[lang].map((chip) => (
            <li
              key={chip}
              className="mono-label inline-flex items-center rounded-[4px] border border-[var(--asesoria-line)] bg-[var(--asesoria-mist)] px-2.5 py-1"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 lg:mt-0">
        <h3 className="text-lg font-medium">{copy.includesHeading}</h3>

        <div ref={timeline} className="session-timeline relative mt-6 max-w-[42ch]">
          <div className="session-timeline-track" aria-hidden>
            <span className="session-timeline-fill" style={{ transform: `scaleY(${progress})` }} />
          </div>

          <ol className="relative grid gap-8">
            {copy.includes.map((item, index) => (
              <li
                key={item}
                data-session-step={index}
                className={`session-step${visible[index] || reduced ? " is-in" : ""}`}
              >
                <span className="session-step-dot" aria-hidden>
                  <StepIcon name={STEP_ICONS[index] ?? "arrow"} />
                </span>
                <p className="text-base leading-relaxed text-secondary">{item}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="session-note mt-8 flex max-w-[52ch] gap-3 rounded-[4px] border border-[var(--asesoria-line)] bg-[var(--asesoria-mist)] px-4 py-3">
          <InfoIcon />
          <p className="text-sm leading-relaxed text-secondary">{copy.sessionNote}</p>
        </div>

        <h3 className="mt-10 text-lg font-medium">{copy.excludesHeading}</h3>
        <ul className="mt-4 max-w-[42ch] space-y-3">
          {copy.excludes.map((item) => (
            <li key={item} className="flex gap-2.5 text-base leading-relaxed text-secondary">
              <span className="mt-0.5 shrink-0 text-[var(--asesoria-secondary)]" aria-hidden>
                ✕
              </span>
              <ExcludeLine text={item} onSetupClick={scrollToSetup} />
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`${CTA}${reduced ? "" : " pkg-shimmer"}`}
            onClick={() =>
              trackAdvisory(
                "cta_click",
                {
                  button_id: "session_primary",
                  package: "session",
                  location: "sesion",
                  type: "whatsapp",
                },
                { contact: true }
              )
            }
          >
            {copy.primaryCta}
          </a>
        </div>
      </div>
    </div>
  );
}

function ExcludeLine({
  text,
  onSetupClick,
}: {
  text: string;
  onSetupClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const marker = "Business Setup";
  const index = text.indexOf(marker);
  if (index === -1) return <>{text}</>;

  const before = text.slice(0, index);
  const after = text.slice(index + marker.length);

  return (
    <span>
      {before}
      <a
        href="#pkg-setup"
        className="inline-flex min-h-11 items-center gap-1 font-medium text-ink no-underline"
        onClick={onSetupClick}
      >
        {marker}
        <span aria-hidden>→</span>
      </a>
      {after}
    </span>
  );
}

function StepIcon({ name }: { name: (typeof STEP_ICONS)[number] }) {
  const common = {
    width: 14,
    height: 14,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
  };
  const stroke = { stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  if (name === "search") {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="6.5" {...stroke} />
        <path d="m16 16 3.5 3.5" {...stroke} />
      </svg>
    );
  }
  if (name === "clock") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" {...stroke} />
        <path d="M12 8v4.5L15 14" {...stroke} />
      </svg>
    );
  }
  if (name === "bolt") {
    return (
      <svg {...common}>
        <path d="M13 2 4 14h7l-1 8 10-14h-7l0-6z" {...stroke} />
      </svg>
    );
  }
  if (name === "chat") {
    return (
      <svg {...common}>
        <path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 19 15.5H10l-4 3v-3H5A1.5 1.5 0 0 1 3.5 14V7A1.5 1.5 0 0 1 5 5.5Z" {...stroke} />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M5 12h12M13 6l6 6-6 6" {...stroke} />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg
      className="mt-0.5 size-4 shrink-0 text-[var(--asesoria-secondary)]"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 7.2v3.6M8 5.2h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
