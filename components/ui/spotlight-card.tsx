"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  reduced?: boolean;
};

/** React Bits–inspired Spotlight Card: soft gray spotlight follows the pointer. */
export function SpotlightCard({ children, className, reduced = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 40, on: false });

  const onMove = (clientX: number, clientY: number) => {
    if (reduced) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    setSpot({
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100,
      on: true,
    });
  };

  return (
    <div
      ref={ref}
      className={cn("spotlight-card", className)}
      style={
        {
          "--spot-x": `${spot.x}%`,
          "--spot-y": `${spot.y}%`,
          "--spot-opacity": spot.on && !reduced ? "1" : "0",
        } as CSSProperties
      }
      onPointerMove={(event) => onMove(event.clientX, event.clientY)}
      onPointerLeave={() => setSpot((s) => ({ ...s, on: false }))}
      onFocus={() => setSpot((s) => ({ ...s, on: true, x: 50, y: 30 }))}
      onBlur={() => setSpot((s) => ({ ...s, on: false }))}
      tabIndex={0}
    >
      {children}
    </div>
  );
}
