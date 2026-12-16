"use client";

import React, { useEffect, useMemo, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { AnimatePresence, motion, type MotionProps } from "motion/react";
import { cn } from "@/lib/cn";

export function AnimatedListItem({ children }: { children: ReactNode }) {
  const animations: MotionProps = {
    initial: { scale: 0.92, opacity: 0, y: 8 },
    animate: { scale: 1, opacity: 1, y: 0 },
    exit: { scale: 0.96, opacity: 0 },
    transition: { type: "spring", stiffness: 350, damping: 40 },
  };

  return (
    <motion.div {...animations} layout className="mx-auto w-full">
      {children}
    </motion.div>
  );
}

export interface AnimatedListProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  delay?: number;
  /** When true, show every child immediately (reduced motion). */
  reduced?: boolean;
  /** Reset key — bump to restart the sequence. */
  resetKey?: string | number;
  /**
   * Magic UI defaults to newest-on-top. Use `bottom` for chat transcripts
   * (oldest first, newest appended below).
   */
  stack?: "top" | "bottom";
  /** Fires once after the last item has been revealed. */
  onComplete?: () => void;
}

/** Magic UI Animated List — items appear one by one with a spring. */
export const AnimatedList = React.memo(function AnimatedList({
  children,
  className,
  delay = 900,
  reduced = false,
  resetKey = 0,
  stack = "top",
  onComplete,
  ...props
}: AnimatedListProps) {
  const childrenArray = useMemo(() => React.Children.toArray(children), [children]);
  const initialIndex = reduced ? Math.max(0, childrenArray.length - 1) : -1;
  const [index, setIndex] = useState(initialIndex);
  const [seq, setSeq] = useState(0);
  const onCompleteRef = React.useRef(onComplete);
  const completedForKey = React.useRef<string | number | null>(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    completedForKey.current = null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restart sequence when resetKey changes
    setIndex(reduced ? Math.max(0, childrenArray.length - 1) : -1);
    setSeq((s) => s + 1);
  }, [resetKey, reduced, childrenArray.length]);

  useEffect(() => {
    if (childrenArray.length === 0) return;

    const finish = () => {
      if (completedForKey.current === resetKey) return;
      completedForKey.current = resetKey;
      onCompleteRef.current?.();
    };

    if (reduced) {
      finish();
      return;
    }

    if (index < 0) {
      const start = window.setTimeout(() => setIndex(0), 80);
      return () => window.clearTimeout(start);
    }

    if (index >= childrenArray.length - 1) {
      finish();
      return;
    }

    const timeout = window.setTimeout(() => setIndex((prev) => prev + 1), delay);
    return () => window.clearTimeout(timeout);
  }, [index, delay, childrenArray.length, reduced, resetKey, seq]);

  const itemsToShow = useMemo(() => {
    if (index < 0 && !reduced) return [];
    const shown = childrenArray.slice(0, Math.max(0, index) + 1);
    return stack === "top" ? [...shown].reverse() : shown;
  }, [index, childrenArray, reduced, stack]);

  return (
    <div
      className={cn(
        "flex w-full flex-col items-stretch gap-2",
        stack === "top" ? "justify-end" : "justify-start",
        className
      )}
      {...props}
    >
      <AnimatePresence initial={!reduced}>
        {itemsToShow.map((item) => (
          <AnimatedListItem key={(item as React.ReactElement).key}>{item}</AnimatedListItem>
        ))}
      </AnimatePresence>
    </div>
  );
});
