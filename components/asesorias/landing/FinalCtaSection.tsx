"use client";

import { useEffect, useRef, useState } from "react";
import type { LandingCopy } from "@/lib/asesoriaLanding";
import { REDUCED } from "@/lib/gsap";
import { trackAdvisory } from "@/lib/asesoriaAnalytics";
import { TITLE_MARKS } from "@/lib/titleMark";
import { DotPattern } from "@/components/ui/dot-pattern";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ShimmerButton } from "@/components/ui/shimmer-button";

export default function FinalCtaSection({
  copy,
  callHref,
}: {
  copy: LandingCopy;
  /** The button promises the free 15-minute call, so it opens that message. */
  callHref: string;
}) {
  const section = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);
  const [dotOk, setDotOk] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 40, on: false });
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

  return (
    <section
      ref={section}
      id="cta-final"
      className="band-ink final-cta relative overflow-hidden"
      onPointerMove={(e) => onMove(e.clientX, e.clientY)}
      onPointerLeave={() => setSpot((s) => ({ ...s, on: false }))}
    >
      {!reduced ? <DotPattern spotlight={dotOk ? spot : undefined} className="final-cta-dots" /> : null}

      <div className="shell relative z-[1] py-16 sm:py-24 lg:py-28">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-x-10 xl:gap-x-14">
          <div className="min-w-0">
            <p className="mono-label">{copy.finalKicker}</p>
            <ScrollReveal
              as="h2"
              className="mt-4 max-w-[16ch] text-title font-semibold text-balance"
              highlightWord={highlightWord}
              reduced={reduced}
            >
              {copy.finalTitle}
            </ScrollReveal>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-ink-2">{copy.finalBody}</p>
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
              {copy.callCta}
            </ShimmerButton>
            <p className="mt-3 text-sm leading-relaxed text-ink-2 lg:max-w-[22ch]">
              {copy.callNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
