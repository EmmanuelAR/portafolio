"use client";

import { type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = ComponentPropsWithoutRef<"a"> & {
  children: ReactNode;
  shimmerColor?: string;
  shimmerDuration?: string;
  reduced?: boolean;
};

/**
 * Magic UI Shimmer Button — adapted as an anchor using asesorías CTA styles.
 * CSS shimmer lives in `.pkg-shimmer` / `.shimmer-btn`.
 */
export function ShimmerButton({
  children,
  className,
  shimmerColor = "rgba(255,255,255,0.55)",
  shimmerDuration = "3.2s",
  reduced = false,
  style,
  ...props
}: Props) {
  return (
    <a
      className={cn("btn btn-primary shimmer-btn", !reduced && "pkg-shimmer", className)}
      style={
        {
          "--shimmer-color": shimmerColor,
          "--shimmer-duration": shimmerDuration,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {children}
    </a>
  );
}
