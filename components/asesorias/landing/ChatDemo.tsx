"use client";

import { useEffect, useRef, useState } from "react";
import { REDUCED } from "@/lib/gsap";
import { DEMO_REPLAY, demoScript, type DemoLine } from "@/lib/asesoriaDemo";
import type { Lang } from "@/lib/i18n";
import type { NicheId } from "@/lib/asesoriaLanding";

/**
 * A conversation that answers itself. Every line is in the DOM from the first
 * paint; motion only reveals it. Reduced motion shows the whole transcript.
 */
export default function ChatDemo({
  lang,
  id,
}: {
  lang: Lang;
  id: NicheId;
}) {
  const lines = demoScript(lang, id);
  const root = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const [play, setPlay] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(REDUCED).matches;
    if (reduced) {
      // The transcript is already in the DOM; this only unhides it.
      // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia is read after hydration
      setShown(lines.length);
      return;
    }

    let timer = 0;
    let step = 0;
    const start = () => {
      setShown(0);
      step = 0;
      timer = window.setInterval(() => {
        step += 1;
        setShown(step);
        if (step >= lines.length) window.clearInterval(timer);
      }, 650);
    };

    const node = root.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      start();
      return () => window.clearInterval(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        start();
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [lines, play]);

  return (
    <div ref={root} className="mt-4 max-w-md">
      <div className="rounded-[4px] border border-[var(--asesoria-line)] bg-[var(--asesoria-mist)] p-3 sm:p-4">
        <ol className="grid gap-2">
          {lines.map((line, index) => (
            <li key={`${line.text}-${index}`} className={index < shown ? "" : "sr-only"}>
              <Bubble line={line} />
            </li>
          ))}
        </ol>
      </div>
      <button
        type="button"
        className="mono-label mt-3 inline-flex min-h-11 items-center"
        onClick={() => setPlay((value) => value + 1)}
      >
        {DEMO_REPLAY[lang]}
      </button>
    </div>
  );
}

function Bubble({ line }: { line: DemoLine }) {
  const bot = line.from === "bot";
  return (
    <p
      className={`max-w-[34ch] rounded-[4px] px-3 py-2 text-[15px] leading-snug ${
        bot ? "ml-auto bg-[var(--asesoria-cta)] text-[var(--asesoria-cta-ink)]" : "bg-white text-[var(--asesoria-ink)]"
      }`}
    >
      {line.text}
    </p>
  );
}
