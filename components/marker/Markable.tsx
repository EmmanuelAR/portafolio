"use client";

import type { ReactNode } from "react";
import type { Mark, MarkGroup } from "@/lib/marks";
import { useMarks } from "./MarksProvider";

export function Markable({
  id,
  label,
  phrase,
  group,
  children,
  className = "",
}: {
  id: string;
  label: string;
  phrase?: string;
  group: MarkGroup;
  children: ReactNode;
  className?: string;
}) {
  const { has, toggle } = useMarks();
  const on = has(id);
  const mark: Mark = { id, label, phrase, group };
  return (
    <button
      type="button"
      className={`markable inline-flex min-h-11 max-w-full items-center text-left ${className}`}
      aria-pressed={on}
      onClick={() => toggle(mark)}
    >
      {children}
    </button>
  );
}
