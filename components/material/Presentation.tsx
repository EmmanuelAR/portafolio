"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/material/slides";
import SlideView, { type DeckLayout } from "@/components/material/slides-view";

const STAGE_W = 1920;
const STAGE_H = 1080;

function clampIndex(slide: number | undefined, count: number): number {
  if (slide == null || !Number.isInteger(slide) || slide < 1) return 0;
  return Math.min(slide, count) - 1;
}

export default function Presentation({
  slides,
  initialSlide = 1,
}: {
  slides: readonly Slide[];
  initialSlide?: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const [index, setIndex] = useState(() => clampIndex(initialSlide, slides.length));
  const [scale, setScale] = useState(1);
  const [layout, setLayout] = useState<DeckLayout>("stage");
  const [ready, setReady] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const go = useCallback(
    (delta: number) => {
      setIndex((current) => {
        const next = current + delta;
        if (next < 0 || next >= slides.length) return current;
        return next;
      });
    },
    [slides.length],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const measure = () => {
      const width = root.clientWidth;
      const height = root.clientHeight;
      const nextScale = Math.min(width / STAGE_W, height / STAGE_H);
      const portrait = height > width && width < 900;
      setScale(Number.isFinite(nextScale) && nextScale > 0 ? nextScale : 1);
      setLayout(portrait ? "flow" : "stage");
      setReady(true);
    };

    measure();
    window.addEventListener("resize", measure);
    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measure);
      observer.observe(root);
    }
    return () => {
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input, textarea, select")) return;
      const typingInControl =
        target instanceof HTMLElement &&
        Boolean(target.closest("button, a")) &&
        (event.key === " " || event.code === "Space");
      if (typingInControl) return;

      if (
        event.key === "ArrowRight" ||
        event.key === "PageDown" ||
        event.key === " " ||
        event.code === "Space"
      ) {
        event.preventDefault();
        go(1);
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        go(-1);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  useEffect(() => {
    function onChange() {
      setFullscreen(document.fullscreenElement === rootRef.current);
    }
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const slide = slides[index];
  if (!slide) return null;
  const dark = slide.kind === "cover";

  function onClick(event: React.MouseEvent<HTMLDivElement>) {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    const target = event.target;
    if (target instanceof HTMLElement && target.closest("button, a, input, textarea")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX - rect.left < rect.width / 2) go(-1);
    else go(1);
  }

  function onTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function onTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;
    swiped.current = true;
    go(dx < 0 ? 1 : -1);
  }

  async function toggleFullscreen() {
    const root = rootRef.current;
    if (!root?.requestFullscreen) return;
    try {
      if (document.fullscreenElement === root) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch {
      // The Fullscreen API can reject without a user gesture or on unsupported browsers.
    }
  }

  return (
    <div
      ref={rootRef}
      data-testid="deck"
      data-ready={ready ? "true" : "false"}
      data-layout={layout}
      data-slide={index + 1}
      role="region"
      aria-roledescription="diapositiva"
      aria-label={`${index + 1} de ${slides.length}`}
      onClick={onClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={{
        position: "fixed",
        inset: 0,
        background: dark ? "#0C0320" : "#FFFFFF",
        color: "#14151D",
        overflow: layout === "flow" ? "auto" : "hidden",
        touchAction: "manipulation",
      }}
    >
      {layout === "flow" ? (
        <SlideView slide={slide} layout="flow" />
      ) : (
        <div style={{ position: "relative", height: "100%", width: "100%" }}>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: STAGE_W,
              height: STAGE_H,
              marginLeft: -STAGE_W / 2,
              marginTop: -STAGE_H / 2,
              transform: `scale(${scale})`,
            }}
          >
            <SlideView slide={slide} layout="stage" />
          </div>
        </div>
      )}

      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}>
        <button
          type="button"
          onClick={toggleFullscreen}
          style={{
            pointerEvents: "auto",
            position: "absolute",
            left: 20,
            bottom: 16,
            border: "1px solid rgba(20,21,29,0.08)",
            background: "#FFFFFF",
            color: "#14151D",
            borderRadius: 999,
            padding: "8px 14px",
            font: "inherit",
            fontSize: 13,
            fontWeight: 600,
            boxShadow: "0 1px 2px rgba(20,21,29,0.06)",
            cursor: "pointer",
          }}
        >
          {fullscreen ? "Salir" : "Pantalla completa"}
        </button>
        <p
          data-testid="deck-counter"
          style={{
            position: "absolute",
            right: 20,
            bottom: 16,
            margin: 0,
            background: "#FFFFFF",
            color: "#14151D",
            borderRadius: 999,
            padding: "8px 12px",
            fontSize: 13,
            fontWeight: 600,
            fontVariantNumeric: "tabular-nums",
            border: "1px solid rgba(20,21,29,0.08)",
            boxShadow: "0 1px 2px rgba(20,21,29,0.06)",
          }}
        >
          {index + 1}/{slides.length}
        </p>
      </div>
    </div>
  );
}
