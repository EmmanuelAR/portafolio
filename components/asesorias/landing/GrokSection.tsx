"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { REDUCED } from "@/lib/gsap";
import { titleMarkup } from "@/lib/titleMark";
import type { LandingCopy } from "@/lib/asesoriaLanding";
import type { Lang } from "@/lib/i18n";
import Marked from "@/components/Marked";
import { AnimatedList } from "@/components/ui/animated-list";
import { Iphone } from "@/components/ui/iphone";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/cn";

const MAX_TILT = 6;
const STEP_HOLD_MS = 2200;
const TASK_CHECK_MS = 550;
const LOOP_PAUSE_MS = 1400;

const FEATURE_ICONS = ["message", "bell", "tasks"] as const;

const DEMO = {
  es: {
    client: "Hola, ¿tienen campo el sábado?",
    bot: "¡Hola! Sí, tenemos a las 10:00 a. m. ¿Te lo aparto?",
    reminder: "Recordatorio: tu cita es mañana a las 3:00 p. m.",
    reminderLabel: "Recordatorio",
    tasks: ["Confirmar cita", "Enviar recordatorio", "Actualizar agenda"],
    chips: [
      "¿Tienen disponibilidad el sábado?",
      "Recordatorio enviado",
      "Cita confirmada",
      "Pedido registrado",
    ],
    screenLabel: "Demo de conversación automatizada",
  },
  en: {
    client: "Hi, do you have a field on Saturday?",
    bot: "Hi! Yes, we have 10:00 a.m. Want me to hold it?",
    reminder: "Reminder: your appointment is tomorrow at 3:00 p.m.",
    reminderLabel: "Reminder",
    tasks: ["Confirm appointment", "Send reminder", "Update calendar"],
    chips: [
      "Do you have availability on Saturday?",
      "Reminder sent",
      "Appointment confirmed",
      "Order logged",
    ],
    screenLabel: "Automated conversation demo",
  },
} as const;

type Step = 0 | 1 | 2;

export default function GrokSection({ copy, lang }: { copy: LandingCopy; lang: Lang }) {
  const root = useRef<HTMLDivElement>(null);
  const phoneStage = useRef<HTMLDivElement>(null);
  const demo = DEMO[lang];
  const points = copy.grokPoints;

  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [tiltOk, setTiltOk] = useState(false);
  const [step, setStep] = useState<Step>(0);
  const [runKey, setRunKey] = useState(0);
  const [checks, setChecks] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [tilting, setTilting] = useState(false);
  const advanceTimer = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia after hydration
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const update = () =>
      setTiltOk(window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reduced shows content immediately
      setInView(true);
      setStep(0);
      setChecks(3);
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
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    return () => window.clearTimeout(advanceTimer.current);
  }, []);

  const scheduleNext = (from: Step) => {
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => {
      const next = ((from + 1) % 3) as Step;
      setStep(next);
      setChecks(0);
      setRunKey((k) => k + 1);
    }, from === 2 ? LOOP_PAUSE_MS : STEP_HOLD_MS);
  };

  const jumpTo = (next: Step) => {
    if (reduced) {
      setStep(next);
      return;
    }
    window.clearTimeout(advanceTimer.current);
    setStep(next);
    setChecks(0);
    setRunKey((k) => k + 1);
  };

  const onStepContentReady = () => {
    if (!inView || reduced) return;
    if (step === 2) {
      let n = 0;
      const tick = () => {
        n += 1;
        setChecks(n);
        if (n < 3) {
          advanceTimer.current = window.setTimeout(tick, TASK_CHECK_MS);
        } else {
          scheduleNext(2);
        }
      };
      advanceTimer.current = window.setTimeout(tick, TASK_CHECK_MS);
      return;
    }
    scheduleNext(step);
  };

  const resetTilt = () => {
    setTilting(false);
    setTilt({ x: 0, y: 0 });
  };

  const onTiltMove = (clientX: number, clientY: number) => {
    if (reduced || !tiltOk) return;
    const node = phoneStage.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width - 0.5;
    const py = (clientY - rect.top) / rect.height - 0.5;
    setTilting(true);
    setTilt({ x: -(py * MAX_TILT * 2), y: px * MAX_TILT * 2 });
  };

  const activeStep: Step = reduced ? 0 : step;
  const showMotion = inView && !reduced;

  return (
    <div ref={root} className="grok-section">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,20rem)] lg:gap-x-16 xl:gap-x-20">
        <div className="min-w-0">
          <h2 className="max-w-[16ch] text-3xl font-semibold leading-[1.18] tracking-tight-brand text-balance sm:text-5xl sm:leading-[1.14]">
            <Marked text={titleMarkup(copy.grokTitle)} />
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-secondary">{copy.grokBody}</p>

          <ul className="mt-10 flex flex-col gap-1" role="list">
            {points.map((point, index) => {
              const isActive = activeStep === index;
              return (
                <li key={point}>
                  <button
                    type="button"
                    className={cn(
                      "grok-feature group flex w-full items-start gap-3 rounded-[4px] border-l-2 py-3 pr-3 pl-4 text-left transition-colors",
                      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--asesoria-ink)]",
                      isActive
                        ? "border-[var(--asesoria-cta)] text-[var(--asesoria-ink)]"
                        : "border-transparent text-secondary hover:text-[var(--asesoria-ink)]"
                    )}
                    aria-pressed={isActive}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => jumpTo(index as Step)}
                  >
                    <span
                      className={cn(
                        "mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] border border-[var(--asesoria-line)]",
                        isActive
                          ? "bg-[color-mix(in_srgb,var(--asesoria-cta)_28%,white)] text-[var(--asesoria-ink)]"
                          : "bg-[var(--asesoria-paper)] text-secondary"
                      )}
                      aria-hidden
                    >
                      <FeatureIcon name={FEATURE_ICONS[index] ?? "message"} />
                    </span>
                    <span className="pt-1 text-lg leading-relaxed">{point}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-[260px] sm:max-w-[280px] lg:mx-0 lg:justify-self-end">
          <div
            ref={phoneStage}
            className="relative [perspective:900px]"
            onPointerMove={(e) => onTiltMove(e.clientX, e.clientY)}
            onPointerLeave={resetTilt}
          >
            <div
              className="will-change-transform transition-transform duration-200 ease-out"
              style={
                reduced || !tiltOk
                  ? undefined
                  : {
                      transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilting ? 1.02 : 1})`,
                    }
              }
            >
              <Iphone className="w-full drop-shadow-[0_18px_40px_rgba(10,10,10,0.14)]">
                <div
                  className="flex h-full flex-col bg-[#f7f7f8] pt-12"
                  role="region"
                  aria-label={demo.screenLabel}
                >
                  <div className="border-b border-[var(--asesoria-line)] bg-white px-4 py-2.5">
                    <p className="text-center text-[11px] font-medium tracking-tight text-[var(--asesoria-ink)]">
                      {lang === "es" ? "Asistente" : "Assistant"}
                    </p>
                  </div>

                  <div className="relative flex-1 overflow-hidden px-3 py-3">
                    {reduced ? (
                      <StaticChat demo={demo} />
                    ) : showMotion ? (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${step}-${runKey}`}
                          className="flex h-full flex-col"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {step === 0 ? (
                            <AnimatedList
                              stack="bottom"
                              delay={1000}
                              resetKey={`${runKey}-msg`}
                              className="gap-2.5"
                              onComplete={onStepContentReady}
                            >
                              <Bubble key="client" from="client" text={demo.client} />
                              <Bubble key="bot" from="bot" text={demo.bot} />
                            </AnimatedList>
                          ) : null}

                          {step === 1 ? (
                            <AnimatedList
                              stack="bottom"
                              delay={700}
                              resetKey={`${runKey}-rem`}
                              onComplete={onStepContentReady}
                            >
                              <ReminderCard
                                key="reminder"
                                label={demo.reminderLabel}
                                text={demo.reminder}
                              />
                            </AnimatedList>
                          ) : null}

                          {step === 2 ? (
                            <AnimatedList
                              stack="bottom"
                              delay={700}
                              resetKey={`${runKey}-tasks`}
                              className="gap-2"
                              onComplete={onStepContentReady}
                            >
                              {demo.tasks.map((task, i) => (
                                <TaskRow key={task} label={task} checked={checks > i} />
                              ))}
                            </AnimatedList>
                          ) : null}
                        </motion.div>
                      </AnimatePresence>
                    ) : (
                      <div className="h-full" aria-hidden />
                    )}
                  </div>
                </div>
              </Iphone>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-12 overflow-hidden">
        {reduced ? (
          <ul className="flex flex-wrap gap-2" role="list">
            {demo.chips.map((chip) => (
              <li key={chip}>
                <Chip>{chip}</Chip>
              </li>
            ))}
          </ul>
        ) : (
          <Marquee pauseOnHover className="[--duration:48s] [--gap:0.75rem] p-0">
            {demo.chips.map((chip) => (
              <Chip key={chip}>{chip}</Chip>
            ))}
          </Marquee>
        )}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[var(--asesoria-mist)] to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[var(--asesoria-mist)] to-transparent"
          aria-hidden
        />
      </div>

      <p className="mt-12 max-w-[52ch] text-sm leading-relaxed text-quiet">{copy.grokDisclaimer}</p>
    </div>
  );
}

function Chip({ children }: { children: string }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-[4px] border border-[var(--asesoria-line)] bg-[color-mix(in_srgb,var(--asesoria-ink)_4%,white)] px-3 py-1.5 text-sm text-secondary">
      {children}
    </span>
  );
}

function Bubble({ from, text }: { from: "client" | "bot"; text: string }) {
  const isClient = from === "client";
  return (
    <div className={cn("flex w-full", isClient ? "justify-end" : "justify-start")}>
      <p
        className={cn(
          "max-w-[88%] rounded-2xl px-3 py-2 text-[13px] leading-snug",
          isClient
            ? "rounded-br-md bg-[var(--asesoria-cta)] text-[var(--asesoria-cta-ink)]"
            : "rounded-bl-md border border-[var(--asesoria-line)] bg-white text-[var(--asesoria-ink)]"
        )}
      >
        {text}
      </p>
    </div>
  );
}

function ReminderCard({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-[10px] border border-[var(--asesoria-line)] bg-white px-3 py-3 shadow-[0_1px_2px_rgba(10,10,10,0.04)]">
      <div className="flex items-start gap-2.5">
        <span
          className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-[6px] bg-[color-mix(in_srgb,var(--asesoria-cta)_32%,white)] text-[var(--asesoria-ink)]"
          aria-hidden
        >
          <FeatureIcon name="bell" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wide text-secondary">{label}</p>
          <p className="mt-1 text-[13px] leading-snug text-[var(--asesoria-ink)]">{text}</p>
        </div>
      </div>
    </div>
  );
}

function TaskRow({ label, checked }: { label: string; checked: boolean }) {
  return (
    <div className="flex items-center gap-2.5 rounded-[8px] border border-[var(--asesoria-line)] bg-white px-3 py-2.5">
      <span
        className={cn(
          "inline-flex size-5 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
          checked
            ? "border-[var(--asesoria-cta)] bg-[var(--asesoria-cta)] text-[var(--asesoria-cta-ink)]"
            : "border-[var(--asesoria-line)] bg-white"
        )}
        aria-hidden
      >
        {checked ? (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5 10 17l9-10"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </span>
      <span
        className={cn(
          "text-[13px] leading-snug",
          checked ? "text-secondary line-through" : "text-[var(--asesoria-ink)]"
        )}
      >
        {label}
      </span>
    </div>
  );
}

function StaticChat({ demo }: { demo: (typeof DEMO)["es"] | (typeof DEMO)["en"] }) {
  return (
    <div className="flex flex-col gap-2.5">
      <Bubble from="client" text={demo.client} />
      <Bubble from="bot" text={demo.bot} />
      <ReminderCard label={demo.reminderLabel} text={demo.reminder} />
      {demo.tasks.map((task) => (
        <TaskRow key={task} label={task} checked />
      ))}
    </div>
  );
}

function FeatureIcon({ name }: { name: (typeof FEATURE_ICONS)[number] }) {
  const common = {
    width: 16,
    height: 16,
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

  if (name === "bell") {
    return (
      <svg {...common}>
        <path
          d="M6.5 9.5a5.5 5.5 0 0 1 11 0c0 4.2 1.5 5.5 1.5 5.5H5s1.5-1.3 1.5-5.5Z"
          {...s}
        />
        <path d="M10 18.5a2 2 0 0 0 4 0" {...s} />
      </svg>
    );
  }
  if (name === "tasks") {
    return (
      <svg {...common}>
        <path d="M9 7h11M9 12h11M9 17h11" {...s} />
        <path d="M4.5 7.2 5.8 8.5 8 6M4.5 12.2 5.8 13.5 8 11M4.5 17.2 5.8 18.5 8 16" {...s} />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path
        d="M5 5.5h14A1.5 1.5 0 0 1 20.5 7v7A1.5 1.5 0 0 1 19 15.5h-8.5L6 19v-3.5H5A1.5 1.5 0 0 1 3.5 14V7A1.5 1.5 0 0 1 5 5.5Z"
        {...s}
      />
    </svg>
  );
}
