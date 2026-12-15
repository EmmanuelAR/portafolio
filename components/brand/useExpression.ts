"use client";

import { useEffect, useState } from "react";
import type { Expression } from "@/components/Avatar";
import { useMarks } from "@/components/marker/MarksProvider";

const FACES = new Set<Expression>(["smile", "calm", "serious", "tired", "logo"]);

function asFace(value: string | undefined): Expression | null {
  if (value && FACES.has(value as Expression)) return value as Expression;
  return null;
}

/**
 * Calm (or the provider default) until a [data-face] section is on screen.
 * Hover and keyboard focus on a [data-face] link win while the pointer is there.
 * Any mark turns the face into a smile.
 */
export function useExpression(): Expression {
  const { face, count } = useMarks();
  const [section, setSection] = useState<Expression>(face);
  const [tracked, setTracked] = useState(face);
  if (tracked !== face) {
    setTracked(face);
    setSection(face);
  }

  useEffect(() => {
    const pick = (value: string | undefined) => {
      const next = asFace(value);
      if (next) setSection(next);
    };

    const onOver = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const node = target.closest("[data-face]");
      if (node instanceof HTMLElement) pick(node.dataset.face);
    };

    const onLeave = (event: MouseEvent | FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const node = target.closest("[data-face]");
      if (!(node instanceof HTMLElement) || node.tagName !== "A") return;
      const next = event.relatedTarget;
      if (next instanceof Node && node.contains(next)) return;
      setSection(face);
    };

    document.addEventListener("mouseover", onOver);
    document.addEventListener("focusin", onOver);
    document.addEventListener("mouseout", onLeave);
    document.addEventListener("focusout", onLeave);

    const ratios = new Map<Element, number>();
    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
          const best = [...ratios.entries()]
            .filter(([, ratio]) => ratio >= 0.35)
            .sort((a, b) => b[1] - a[1])[0];
          if (best && best[0] instanceof HTMLElement) pick(best[0].dataset.face);
          else setSection(face);
        },
        { threshold: [0.35, 0.6] }
      );
      document.querySelectorAll<HTMLElement>("[data-face]").forEach((node) => observer?.observe(node));
    }

    return () => {
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("focusin", onOver);
      document.removeEventListener("mouseout", onLeave);
      document.removeEventListener("focusout", onLeave);
      observer?.disconnect();
    };
  }, [face]);

  if (count > 0) return "smile";
  return section;
}
