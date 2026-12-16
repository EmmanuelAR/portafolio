"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Props = {
  children: string;
  /** Word that keeps a permanent highlight (e.g. "procesos"). */
  highlightWord?: string;
  className?: string;
  textClassName?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  reduced?: boolean;
  stagger?: number;
  duration?: number;
  baseOpacity?: number;
  blurStrength?: number;
};

/**
 * React Bits Scroll Reveal — word-by-word enter animation (GSAP + ScrollTrigger).
 * `mode="enter"` equivalent: plays once when the block scrolls into view.
 */
export function ScrollReveal({
  children,
  highlightWord,
  className,
  textClassName,
  as: Tag = "h2",
  reduced = false,
  stagger = 0.05,
  duration = 0.55,
  baseOpacity = 0.12,
  blurStrength = 4,
}: Props) {
  const root = useRef<HTMLElement>(null);
  const words = children.trim().split(/\s+/).filter(Boolean);

  useGSAP(
    () => {
      if (reduced) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const nodes = root.current?.querySelectorAll<HTMLElement>("[data-sr-word]");
        if (!nodes?.length) return;

        gsap.set(nodes, {
          opacity: baseOpacity,
          filter: `blur(${blurStrength}px)`,
          y: 10,
        });

        gsap.to(nodes, {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration,
          stagger,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 85%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [children, reduced, stagger, duration, baseOpacity, blurStrength] }
  );

  const content: ReactNode = words.map((word, index) => {
    const bare = word.replace(/[.,;:!?\u00bf\u00a1"']+$/g, "").replace(/^[¿¡"']+/g, "");
    const marked = Boolean(highlightWord && bare === highlightWord);
    return (
      <span key={`${word}-${index}`} className="inline-block whitespace-pre">
        <span
          data-sr-word=""
          className={cn(textClassName, marked && "hl scroll-reveal-mark")}
        >
          {word}
        </span>
        {index < words.length - 1 ? " " : null}
      </span>
    );
  });

  return (
    <Tag ref={root as never} className={cn(className)}>
      {content}
    </Tag>
  );
}
