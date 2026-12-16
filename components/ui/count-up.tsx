"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/cn";

type Props = {
  to: number;
  from?: number;
  duration?: number;
  delay?: number;
  /** Pad with leading zeros, e.g. 2 → "01". */
  pad?: number;
  className?: string;
  startWhen?: boolean;
  reduced?: boolean;
};

/**
 * React Bits–style Count Up (motion springs), formatted with leading zeros
 * for step numbers 01–04.
 */
export function CountUp({
  to,
  from = 0,
  duration = 1.2,
  delay = 0,
  pad = 2,
  className,
  startWhen = true,
  reduced = false,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const motionValue = useMotionValue(from);
  const spring = useSpring(motionValue, { damping: 48, stiffness: 100 });
  const [display, setDisplay] = useState(() => String(from).padStart(pad, "0"));
  void duration;

  useEffect(() => {
    if (reduced || !startWhen || !inView) return;
    const timer = window.setTimeout(() => motionValue.set(to), delay * 1000);
    return () => window.clearTimeout(timer);
  }, [delay, inView, motionValue, reduced, startWhen, to]);

  useEffect(() => {
    if (reduced) return;
    const unsub = spring.on("change", (latest) => {
      setDisplay(String(Math.round(latest)).padStart(pad, "0"));
    });
    return () => unsub();
  }, [pad, reduced, spring]);

  const text = reduced ? String(to).padStart(pad, "0") : display;

  return (
    <span ref={ref} className={cn("tabular-nums", className)} aria-hidden>
      {text}
    </span>
  );
}
