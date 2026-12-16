"use client";

import { useEffect, useId, useRef, useState, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Props = ComponentPropsWithoutRef<"div"> & {
  width?: number;
  height?: number;
  cr?: number;
  /** Cursor spotlight as % of the container; omit or `on: false` for static grid. */
  spotlight?: { x: number; y: number; on: boolean };
};

/**
 * Magic UI Dot Pattern — subtle dark-gray dots on black.
 * Optional spotlight layer brightens dots near the cursor (desktop).
 */
export function DotPattern({
  width = 22,
  height = 22,
  cr = 1,
  className,
  spotlight,
  ...props
}: Props) {
  const uid = useId().replace(/:/g, "");
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const measure = () => setReady(node.getBoundingClientRect().width > 0);
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(node);
    return () => ro?.disconnect();
  }, []);

  const patternId = `dot-base-${uid}`;
  const glowId = `dot-glow-${uid}`;
  const showSpot = Boolean(spotlight?.on && ready);

  return (
    <div
      ref={root}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      {...props}
    >
      <svg className="absolute inset-0 size-full text-[#2a2a2a]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={patternId} width={width} height={height} patternUnits="userSpaceOnUse">
            <circle cx={width / 2} cy={height / 2} r={cr} fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      <svg
        className="absolute inset-0 size-full text-[#5c5c5c] transition-opacity duration-200"
        style={{
          opacity: showSpot ? 1 : 0,
          maskImage: showSpot
            ? `radial-gradient(240px circle at ${spotlight!.x}% ${spotlight!.y}%, black 0%, transparent 72%)`
            : undefined,
          WebkitMaskImage: showSpot
            ? `radial-gradient(240px circle at ${spotlight!.x}% ${spotlight!.y}%, black 0%, transparent 72%)`
            : undefined,
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={glowId} width={width} height={height} patternUnits="userSpaceOnUse">
            <circle cx={width / 2} cy={height / 2} r={cr} fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${glowId})`} />
      </svg>
    </div>
  );
}
