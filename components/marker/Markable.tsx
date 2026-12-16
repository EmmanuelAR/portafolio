"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { Mark, MarkGroup } from "@/lib/marks";
import { useMarks } from "./MarksProvider";

type Props = {
  id: string;
  label: string;
  phrase?: string;
  group: MarkGroup;
  children: ReactNode;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "aria-pressed" | "onClick" | "children" | "className">;

export function Markable({ id, label, phrase, group, children, className = "", ...rest }: Props) {
  const { has, toggle } = useMarks();
  const on = has(id);
  const mark: Mark = { id, label, phrase, group };
  return (
    <button
      type="button"
      className={`markable min-h-11 items-center text-left ${className}`}
      aria-pressed={on}
      onClick={() => toggle(mark)}
      {...rest}
    >
      {children}
    </button>
  );
}
