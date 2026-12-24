"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Marked from "@/components/Marked";
import { Markable } from "@/components/marker/Markable";
import { gsap, useGSAP, MOTION_OK, REDUCED } from "@/lib/gsap";
import { titleMarkup } from "@/lib/titleMark";
import type { Lang } from "@/lib/i18n";
import { landingCopy } from "@/lib/asesoriaLanding";
import MessagePreview from "./MessagePreview";
import { SECTION_TITLE } from "./SectionTitle";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function TitleWords({ text }: { text: string }) {
  const marked = titleMarkup(text);
  const tokens = marked.split(/(\s+)/);
  return (
    <>
      {tokens.map((token, index) => {
        if (!token) return null;
        if (/^\s+$/.test(token)) return <span key={`s-${index}`}>{token}</span>;
        if (token.includes("==")) {
          return (
            <span key={`m-${index}`} data-problem-word className="problem-title-word">
              <Marked text={token} />
            </span>
          );
        }
        return (
          <span key={`w-${index}`} data-problem-word className="problem-title-word">
            {token}
          </span>
        );
      })}
    </>
  );
}

export default function ProblemsSection({ lang, message }: { lang: Lang; message: string }) {
  const copy = landingCopy(lang);
  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLOListElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [pill, setPill] = useState({ left: 0, top: 0, width: 0, height: 0, on: false });

  const measure = useCallback((index: number | null) => {
    const host = grid.current;
    if (!host || index === null) {
      setPill((prev) => (prev.on ? { ...prev, on: false } : prev));
      return;
    }
    const cell = host.querySelector<HTMLElement>(`[data-problem-cell="${index}"]`);
    if (!cell) return;
    const hostBox = host.getBoundingClientRect();
    const box = cell.getBoundingClientRect();
    setPill({
      left: box.left - hostBox.left,
      top: box.top - hostBox.top,
      width: box.width,
      height: box.height,
      on: true,
    });
  }, []);

  useEffect(() => {
    measure(hover);
  }, [hover, measure]);

  useEffect(() => {
    const onResize = () => measure(hover);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [hover, measure]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const words = gsap.utils.toArray<HTMLElement>("[data-problem-word]");
        if (words.length) {
          gsap.fromTo(
            words,
            { opacity: 0.22 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.04,
              scrollTrigger: {
                trigger: root.current,
                start: "top 78%",
                end: "top 42%",
                scrub: true,
              },
            }
          );
        }

        const cells = gsap.utils.toArray<HTMLElement>("[data-problem-cell]");
        const rules = gsap.utils.toArray<HTMLElement>("[data-problem-rule]");
        const copies = gsap.utils.toArray<HTMLElement>("[data-problem-copy]");
        const close = root.current?.querySelector<HTMLElement>("[data-problem-close]");

        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
        });

        tl.to(".hl[data-draw]", { backgroundSize: "100% 100%", duration: 0.7, ease: "power2.inOut" }, 0.2);
        tl.fromTo(rules, { scaleX: 0 }, { scaleX: 1, duration: 0.45, stagger: 0.12 }, 0);
        tl.fromTo(
          copies,
          { opacity: 0, y: 10 },
          // The whole card is the button, so no leftover transform may trap its hit area.
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.12, clearProps: "transform" },
          0.08
        );
        tl.fromTo(cells, { opacity: 0.35 }, { opacity: 1, duration: 0.35, stagger: 0.12 }, 0);
        if (close) {
          tl.fromTo(close, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, "+=0.05");
        }
      });

      mm.add(REDUCED, () => {
        gsap.set("[data-problem-word], [data-problem-copy], [data-problem-close], [data-problem-cell]", {
          opacity: 1,
          y: 0,
        });
        gsap.set("[data-problem-rule]", { scaleX: 1 });
        gsap.set(".hl[data-draw]", { backgroundSize: "100% 100%" });
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true }
  );

  const hoverStyle: CSSProperties = {
    transform: `translate(${pill.left}px, ${pill.top}px)`,
    width: pill.width,
    height: pill.height,
    opacity: pill.on ? 1 : 0,
  };

  return (
    <div ref={root} data-motion-own className="problems-section">
      <h2 className={SECTION_TITLE}>
        <TitleWords text={copy.problemsTitle} />
      </h2>
      <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-ink-2">{copy.problemsHint}</p>

      <ol
        ref={grid}
        className="problems-grid relative mt-8 grid list-none gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
        onMouseLeave={() => setHover(null)}
      >
        <span aria-hidden className="problems-hover" style={hoverStyle} />
        {copy.problems.map((item, index) => (
          <li
            key={item.text}
            data-problem-cell={index}
            className="problem-cell relative z-[1] flex min-h-0 min-w-0"
            onMouseEnter={() => setHover(index)}
          >
            <div className="problem-cell-inner flex h-full w-full flex-col px-4 py-5 sm:px-5 sm:py-6">
              <span className="problem-num" aria-hidden>
                {pad(index + 1)}
              </span>
              <span data-problem-rule className="problem-rule mt-4" aria-hidden />
              <div data-problem-copy className="mt-4 flex flex-1 items-start">
                <Markable
                  id={`problem-${index}`}
                  label={item.message}
                  group="problem"
                  className="max-w-full text-lg leading-relaxed text-ink-2 after:absolute after:inset-0"
                  onFocus={() => setHover(index)}
                >
                  {item.text}
                </Markable>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div data-problem-close>
        <MessagePreview copy={copy} message={message} />
      </div>
    </div>
  );
}
