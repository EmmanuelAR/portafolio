"use client";

import { useEffect, useState, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

type Direction = "TOP" | "LEFT" | "BOTTOM" | "RIGHT";

type Props = {
  children: ReactNode;
  as?: ElementType;
  containerClassName?: string;
  className?: string;
  duration?: number;
  clockwise?: boolean;
  reduced?: boolean;
} & HTMLAttributes<HTMLElement>;

/**
 * Aceternity Hover Border Gradient — adapted to gray + celeste only.
 * Renders as a `div` by default for large content boxes.
 */
export function HoverBorderGradient({
  children,
  as: Tag = "div",
  containerClassName,
  className,
  duration = 1.2,
  clockwise = true,
  reduced = false,
  ...props
}: Props) {
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState<Direction>("TOP");

  const rotateDirection = (current: Direction): Direction => {
    const dirs: Direction[] = ["TOP", "LEFT", "BOTTOM", "RIGHT"];
    const i = dirs.indexOf(current);
    const next = clockwise ? (i - 1 + dirs.length) % dirs.length : (i + 1) % dirs.length;
    return dirs[next];
  };

  const movingMap: Record<Direction, string> = {
    TOP: "radial-gradient(20.7% 50% at 50% 0%, rgba(164,199,241,0.95) 0%, rgba(164,199,241,0) 100%)",
    LEFT: "radial-gradient(16.6% 43.1% at 0% 50%, rgba(143,182,230,0.9) 0%, rgba(143,182,230,0) 100%)",
    BOTTOM: "radial-gradient(20.7% 50% at 50% 100%, rgba(164,199,241,0.95) 0%, rgba(164,199,241,0) 100%)",
    RIGHT: "radial-gradient(16.2% 41.2% at 100% 50%, rgba(143,182,230,0.9) 0%, rgba(143,182,230,0) 100%)",
  };

  const highlight =
    "radial-gradient(75% 180% at 50% 50%, rgba(164,199,241,0.85) 0%, rgba(10,10,10,0.06) 45%, rgba(255,255,255,0) 100%)";

  useEffect(() => {
    if (reduced || hovered) return;
    const interval = window.setInterval(() => {
      setDirection((prev) => rotateDirection(prev));
    }, duration * 1000);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- rotateDirection is stable enough
  }, [hovered, duration, clockwise, reduced]);

  return (
    <Tag
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={cn("hover-border-gradient relative overflow-visible p-px", containerClassName)}
      {...props}
    >
      <div className={cn("relative z-10 rounded-[inherit]", className)}>{children}</div>
      {reduced ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
          style={{ boxShadow: "inset 0 0 0 1px rgba(10,10,10,0.1)" }}
        />
      ) : (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
          style={{ filter: "blur(2px)" }}
          initial={{ background: movingMap[direction] }}
          animate={{
            background: hovered ? [movingMap[direction], highlight] : movingMap[direction],
          }}
          transition={{ ease: "linear", duration: duration ?? 1 }}
        />
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[1px] z-[1] rounded-[inherit] bg-[var(--asesoria-mist)]"
      />
    </Tag>
  );
}
