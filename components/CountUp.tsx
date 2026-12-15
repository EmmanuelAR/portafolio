"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Counts up to `text` once it scrolls in. The server HTML already shows the final number. */
export default function CountUp({ value, text }: { value: number; text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || value <= 0) return;
      const locale = document.documentElement.lang === "en" ? "en-US" : "es-CR";
      const format = new Intl.NumberFormat(locale);
      gsap.matchMedia().add(MOTION_OK, () => {
        const state = { n: 0 };
        gsap.to(state, {
          n: value,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = format.format(Math.round(state.n));
          },
        });
      });
    },
    { dependencies: [value, text] }
  );

  return <span ref={ref}>{text}</span>;
}
