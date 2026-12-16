"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
} from "react";

/**
 * Sliding grey pill behind the hovered / focused / active child.
 * Inspired by Motion Primitives' Animated Background — CSS only, no new deps.
 */
export default function NavPillGroup({
  children,
  activeId = null,
  className = "",
}: {
  children: ReactNode;
  activeId?: string | null;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pill, setPill] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    visible: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, visible: false });

  const targetId = hoverId ?? activeId;

  const measure = useCallback(() => {
    const host = root.current;
    if (!host || !targetId) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const node = [...host.querySelectorAll<HTMLElement>("[data-pill-id]")].find(
      (el) => el.dataset.pillId === targetId
    );
    if (!node) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const hostBox = host.getBoundingClientRect();
    const box = node.getBoundingClientRect();
    setPill({
      left: box.left - hostBox.left,
      top: box.top - hostBox.top,
      width: box.width,
      height: box.height,
      visible: true,
    });
  }, [targetId]);

  useEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const host = root.current;
    if (!host || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(host);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const idFromEvent = (event: MouseEvent | FocusEvent) => {
    const node = (event.target as Element | null)?.closest?.("[data-pill-id]");
    if (!(node instanceof HTMLElement) || !root.current?.contains(node)) return null;
    return node.dataset.pillId ?? null;
  };

  const style: CSSProperties = {
    transform: `translate(${pill.left}px, ${pill.top}px)`,
    width: pill.width,
    height: pill.height,
    opacity: pill.visible ? 1 : 0,
  };

  return (
    <div
      ref={root}
      className={`nav-pill-group relative ${className}`}
      onMouseLeave={() => setHoverId(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHoverId(null);
      }}
      onMouseOver={(event) => {
        const id = idFromEvent(event);
        if (id) setHoverId(id);
      }}
      onFocus={(event) => {
        const id = idFromEvent(event);
        if (id) setHoverId(id);
      }}
    >
      <span aria-hidden className="nav-pill" style={style} />
      {children}
    </div>
  );
}
