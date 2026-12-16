"use client";

import { useEffect, useRef, useState } from "react";
import { REDUCED } from "@/lib/gsap";
import { titleMarkup } from "@/lib/titleMark";
import type { LandingCopy } from "@/lib/asesoriaLanding";
import type { Lang } from "@/lib/i18n";
import { trackAdvisory } from "@/lib/asesoriaAnalytics";
import { useLang } from "@/lib/i18n";
import Marked from "@/components/Marked";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import { CountUp } from "@/components/ui/count-up";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const STEP_ICONS = ["chat", "card", "clock", "talk"] as const;

const PAYMENT_CHIPS: Record<Lang, [string, string]> = {
  es: ["SINPE Móvil", "Transferencia"],
  en: ["SINPE Móvil", "Bank transfer"],
};

const FREE_BADGE: Record<Lang, string> = {
  es: "Gratis · 15 min",
  en: "Free · 15 min",
};

export default function StartSection({
  copy,
  exploratoryHref,
  location = "como_empezar",
  tone = "paper",
}: {
  copy: LandingCopy;
  exploratoryHref: string;
  location?: string;
  tone?: "paper" | "mist";
}) {
  const { lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const numRefs = [
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
  ];
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [beamMode, setBeamMode] = useState<"none" | "horizontal" | "vertical">("none");

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia after hydration
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const update = () => {
      if (window.matchMedia("(min-width: 1280px)").matches) setBeamMode("horizontal");
      else if (window.matchMedia("(max-width: 639px)").matches) setBeamMode("vertical");
      else setBeamMode("none");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reduced shows steps immediately
      setInView(true);
      return;
    }
    const node = root.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setInView(true);
        trackAdvisory("section_view", {
          section: "como-empezar",
          button_id: "como-empezar",
          location: "como_empezar",
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  const toneClass = tone === "mist" ? "band-mist" : "band-paper";
  const buttonId = location === "como_empezar" ? "start_exploratory" : `start_exploratory_${location}`;
  const showBeams = inView && !reduced;

  return (
    <section ref={root} id="como-empezar" className={toneClass}>
      <div className="shell py-20 sm:py-32 lg:py-40">
        <div className="lg:grid lg:grid-cols-[minmax(14rem,22rem)_minmax(0,1fr)] lg:items-start lg:gap-x-16 xl:gap-x-24">
          <h2 className="max-w-[16ch] text-3xl font-semibold leading-[1.18] tracking-tight-brand text-balance sm:text-5xl sm:leading-[1.14]">
            <Marked text={titleMarkup(copy.startTitle)} />
          </h2>

          <div className="mt-10 lg:mt-0">
            <div ref={stepsRef} className="start-steps-shell relative">
              <ol className="start-steps relative z-[1] grid list-none gap-10 sm:grid-cols-2 sm:gap-10 xl:grid-cols-4 xl:gap-8 [&>li]:relative [&>li]:z-[1]">
                {copy.start.map((step, index) => (
                  <li key={step.title} className="start-step min-w-0">
                    <BlurFade
                      delay={index * 0.18}
                      direction="up"
                      inView
                      reduced={reduced}
                      className="h-full"
                    >
                      <SpotlightCard reduced={reduced} className="start-spotlight h-full rounded-[4px] p-1">
                        <div className="start-step-rail">
                          <span ref={numRefs[index]} className="start-step-num" aria-hidden>
                            <CountUp
                              to={index + 1}
                              pad={2}
                              delay={index * 0.18}
                              duration={0.9}
                              startWhen={inView}
                              reduced={reduced}
                            />
                          </span>
                        </div>

                        <div className="start-step-body">
                          <span className="start-step-icon" aria-hidden>
                            <StepIcon name={STEP_ICONS[index] ?? "chat"} />
                          </span>
                          <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
                          <p className="mt-2 text-base leading-relaxed text-secondary">{step.body}</p>
                          {index === 1 ? (
                            <ul className="mt-3 flex flex-wrap gap-2">
                              {PAYMENT_CHIPS[lang].map((chip) => (
                                <li
                                  key={chip}
                                  className="mono-label inline-flex items-center rounded-[4px] border border-[var(--asesoria-line)] bg-[var(--asesoria-mist)] px-2.5 py-1"
                                >
                                  {chip}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      </SpotlightCard>
                    </BlurFade>
                  </li>
                ))}
              </ol>

              {showBeams && beamMode !== "none"
                ? [0, 1, 2].map((i) => (
                    <AnimatedBeam
                      key={`beam-${beamMode}-${i}`}
                      containerRef={stepsRef}
                      fromRef={numRefs[i]}
                      toRef={numRefs[i + 1]}
                      curvature={0}
                      vertical={beamMode === "vertical"}
                      duration={3.5}
                      delay={i * 0.45}
                      pathColor="rgba(10,10,10,0.12)"
                      gradientStartColor="#a4c7f1"
                      gradientStopColor="#8fb6e6"
                      pathWidth={2}
                    />
                  ))
                : null}
            </div>

            <HoverBorderGradient
              as="div"
              reduced={reduced}
              duration={1.4}
              containerClassName="start-cta-wrap mt-12 w-full rounded-2xl"
              className="start-cta rounded-2xl bg-[var(--asesoria-mist)] p-6 sm:p-8 lg:p-10"
            >
              <p className="mono-label inline-flex items-center rounded-[4px] border border-[var(--asesoria-line)] bg-[var(--asesoria-paper)] px-2.5 py-1">
                {FREE_BADGE[lang]}
              </p>
              <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <div className="min-w-0 max-w-[46ch]">
                  <p className="text-lg font-medium leading-snug tracking-tight-brand sm:text-xl">
                    {copy.startPrompt}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-secondary">{copy.startCall}</p>
                </div>
                <div className="shrink-0">
                  <ShimmerButton
                    href={exploratoryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    reduced={reduced}
                    className="w-full sm:w-auto"
                    onClick={() =>
                      trackAdvisory(
                        "cta_click",
                        {
                          button_id: buttonId,
                          package: "",
                          location,
                          type: "llamada_exploratoria",
                        },
                        { contact: true }
                      )
                    }
                  >
                    {copy.exploratoryCta}
                  </ShimmerButton>
                  <p className="mt-3 text-sm leading-relaxed text-quiet lg:max-w-[28ch]">
                    {copy.exploratoryNote}
                  </p>
                </div>
              </div>
            </HoverBorderGradient>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepIcon({ name }: { name: (typeof STEP_ICONS)[number] }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
  };
  const s = {
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "chat") {
    return (
      <svg {...common}>
        <path
          d="M5 5.5h14A1.5 1.5 0 0 1 20.5 7v7A1.5 1.5 0 0 1 19 15.5h-8.5L6 19v-3.5H5A1.5 1.5 0 0 1 3.5 14V7A1.5 1.5 0 0 1 5 5.5Z"
          {...s}
        />
      </svg>
    );
  }
  if (name === "card") {
    return (
      <svg {...common}>
        <rect x="3.5" y="6" width="17" height="12" rx="2" {...s} />
        <path d="M3.5 10h17M7 14h3" {...s} />
      </svg>
    );
  }
  if (name === "clock") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" {...s} />
        <path d="M12 8v4.5L15 14" {...s} />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M8 10h.01M12 10h.01M16 10h.01" {...s} />
      <path
        d="M5 5.5h14A1.5 1.5 0 0 1 20.5 7v7A1.5 1.5 0 0 1 19 15.5H11l-4.5 3v-3H5A1.5 1.5 0 0 1 3.5 14V7A1.5 1.5 0 0 1 5 5.5Z"
        {...s}
      />
    </svg>
  );
}
