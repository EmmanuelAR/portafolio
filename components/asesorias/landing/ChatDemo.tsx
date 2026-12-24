"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { REDUCED } from "@/lib/gsap";
import {
  DEMO_AUTOPLAY,
  DEMO_CHAT,
  DEMO_COMPOSER,
  DEMO_REPLAY,
  DEMO_STATUS,
  demoScript,
  demoStepCount,
  type DemoLine,
} from "@/lib/asesoriaDemo";
import type { Lang } from "@/lib/i18n";
import type { NicheId } from "@/lib/asesoriaLanding";

const THEM_MS = 700;
const TYPING_MS = 1000;
const BOT_MS = 450;
const CHECK_MS = 500;
const COMPLETE_PAUSE_MS = 1600;

type Props = {
  lang: Lang;
  id: NicheId;
  /** Parent has scrolled the demos section into view. */
  inView: boolean;
  /** Bump to restart the active conversation. */
  replayKey: number;
  onReplay: () => void;
  /** The visitor paused: show the whole conversation, without motion. */
  still: boolean;
  autoplay: boolean;
  onToggleAutoplay: () => void;
  onProgress?: (ratio: number) => void;
  onComplete?: () => void;
};

/**
 * WhatsApp-style chat inside a phone frame. Lines stay in the DOM (sr-only until
 * revealed) so the transcript remains accessible; motion only reveals them.
 */
export default function ChatDemo({
  lang,
  id,
  inView,
  replayKey,
  onReplay,
  still,
  autoplay,
  onToggleAutoplay,
  onProgress,
  onComplete,
}: Props) {
  const lines = useMemo(() => demoScript(lang, id), [lang, id]);
  const chat = DEMO_CHAT[lang][id];
  const status = DEMO_STATUS[lang];
  const totalSteps = useMemo(() => demoStepCount(lang, id), [lang, id]);

  const listRef = useRef<HTMLDivElement>(null);
  const onProgressRef = useRef(onProgress);
  const onCompleteRef = useRef(onComplete);

  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [checks, setChecks] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    onProgressRef.current = onProgress;
    onCompleteRef.current = onComplete;
  }, [onProgress, onComplete]);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia after hydration
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    onProgressRef.current?.(0);
    if (!inView) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset when out of view
      setShown(0);
      setTyping(false);
      setChecks(0);
      return;
    }

    if (reduced || still) {
      setShown(lines.length);
      setTyping(false);
      setChecks(lines.filter((l) => l.from === "bot").length);
      onProgressRef.current?.(1);
      const done = window.setTimeout(() => onCompleteRef.current?.(), COMPLETE_PAUSE_MS);
      return () => window.clearTimeout(done);
    }

    let cancelled = false;
    let timer = 0;
    let step = 0;
    let revealed = 0;
    let blueChecks = 0;

    setShown(0);
    setTyping(false);
    setChecks(0);

    const report = () => onProgressRef.current?.(Math.min(1, step / totalSteps));

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });

    const run = async () => {
      for (let i = 0; i < lines.length; i++) {
        if (cancelled) return;
        const line = lines[i];
        if (line.from === "bot") {
          setTyping(true);
          await wait(TYPING_MS);
          if (cancelled) return;
          setTyping(false);
          step += 1;
          report();
          revealed += 1;
          setShown(revealed);
          step += 1;
          report();
          await wait(BOT_MS);
          if (cancelled) return;
          blueChecks += 1;
          setChecks(blueChecks);
          await wait(CHECK_MS);
        } else {
          await wait(THEM_MS);
          if (cancelled) return;
          revealed += 1;
          setShown(revealed);
          step += 1;
          report();
        }
      }
      if (cancelled) return;
      onProgressRef.current?.(1);
      await wait(COMPLETE_PAUSE_MS);
      if (!cancelled) onCompleteRef.current?.();
    };

    void run();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [id, inView, lines, reduced, still, replayKey, totalSteps]);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [shown, typing]);

  const timeLabel = "10:24";

  return (
    <div className="wa-phone mx-auto w-full max-w-[280px] sm:max-w-[300px]">
      <div className="wa-phone-bezel">
        <div className="wa-phone-notch" aria-hidden />
        <div className="wa-phone-screen flex flex-col">
          <header className="flex shrink-0 items-center gap-2.5 border-b border-black/5 bg-[var(--wa-bar)] px-3 pb-2.5">
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-semibold tracking-tight text-white"
            >
              {chat.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium leading-tight text-[var(--wa-ink)]">
                {chat.name}
              </p>
              <p className="truncate text-[11px] leading-tight text-[var(--wa-meta)]">
                {typing ? status.typing : status.online}
              </p>
            </div>
          </header>

          <div
            ref={listRef}
            className="wa-chat-bg relative min-h-0 flex-1 overflow-y-auto px-2.5 py-3"
          >
            <ol className="grid gap-1.5">
              {lines.map((line, index) => {
                const visible = index < shown;
                return (
                  <li
                    key={`${id}-${line.text}-${index}`}
                    className={visible ? "wa-msg-in" : "sr-only"}
                  >
                    <Bubble
                      line={line}
                      time={timeLabel}
                      checked={
                        line.from === "bot" && index < shown && botOrdinal(lines, index) < checks
                      }
                    />
                  </li>
                );
              })}
            </ol>
            {typing ? (
              <div className="mt-1.5 flex justify-start" aria-hidden>
                <TypingDots />
              </div>
            ) : null}
          </div>

          <div
            className="flex shrink-0 items-center gap-1.5 bg-[var(--wa-bar)] px-2 py-2"
            aria-hidden
          >
            <span className="flex size-8 items-center justify-center text-[var(--wa-icon)]">
              <EmojiIcon />
            </span>
            <span className="flex h-8 flex-1 items-center rounded-full bg-white px-3 text-[12px] text-[var(--wa-meta)]">
              {DEMO_COMPOSER[lang]}
            </span>
            <span className="flex size-8 items-center justify-center text-[var(--wa-icon)]">
              <MicIcon />
            </span>
          </div>
        </div>
      </div>

      {!reduced && (
        <div className="mt-4 flex flex-wrap items-center gap-x-6">
          <button type="button" className={CONTROL} onClick={onToggleAutoplay}>
            {autoplay ? <PauseIcon /> : <PlayIcon />}
            {autoplay ? DEMO_AUTOPLAY[lang].pause : DEMO_AUTOPLAY[lang].play}
          </button>
          <button type="button" className={CONTROL} onClick={onReplay}>
            <ReplayIcon />
            {DEMO_REPLAY[lang]}
          </button>
        </div>
      )}
    </div>
  );
}

const CONTROL = "inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm text-ink-2 hover:text-ink";

function PauseIcon() {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <path d="M3 2h3v10H3zM8 2h3v10H8z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <path d="M3 1.5v11l9-5.5z" />
    </svg>
  );
}

/** 0-based index among bot lines only. */
function botOrdinal(lines: DemoLine[], index: number): number {
  let n = 0;
  for (let i = 0; i < index; i++) if (lines[i].from === "bot") n += 1;
  return n;
}

function Bubble({
  line,
  time,
  checked,
}: {
  line: DemoLine;
  time: string;
  checked: boolean;
}) {
  const bot = line.from === "bot";
  return (
    <div className={`flex ${bot ? "justify-end" : "justify-start"}`}>
      <div
        className={`wa-bubble relative max-w-[88%] px-2.5 pb-1.5 pt-1.5 text-[13px] leading-snug text-[var(--wa-ink)] ${
          bot ? "wa-bubble-out bg-[var(--wa-out)]" : "wa-bubble-in bg-white"
        }`}
      >
        <p>{line.text}</p>
        <span className="mt-0.5 flex items-center justify-end gap-1 text-[10px] leading-none text-[var(--wa-meta)]">
          <time dateTime={time}>{time}</time>
          {bot ? <DoubleCheck blue={checked} /> : null}
        </span>
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <div className="wa-bubble wa-bubble-in flex items-center gap-1 bg-white px-3 py-2.5">
      <span className="wa-dot" />
      <span className="wa-dot" />
      <span className="wa-dot" />
    </div>
  );
}

function DoubleCheck({ blue }: { blue: boolean }) {
  return (
    <svg
      width="16"
      height="11"
      viewBox="0 0 16 11"
      aria-hidden
      className={blue ? "text-[var(--wa-check)]" : "text-[var(--wa-hint)]"}
    >
      <path
        fill="currentColor"
        d="M11.071.5 6.5 5.071 4.929 3.5 3.5 4.929l3 3 6-6L11.071.5Zm-3.5 0L3.07 5.071 1.5 3.5.071 4.929l3 3 6-6L7.571.5Z"
      />
    </svg>
  );
}

function ReplayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7.5 5.5 4 9l3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 9h9.5a6.5 6.5 0 1 1-1.4 12.85"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EmojiIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="10" r="1" fill="currentColor" />
      <circle cx="15" cy="10" r="1" fill="currentColor" />
      <path
        d="M8.5 14.5c1.2 1.4 2.7 2 3.5 2s2.3-.6 3.5-2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6 11a6 6 0 0 0 12 0M12 17v3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
