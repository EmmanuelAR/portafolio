"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Expression } from "@/components/Avatar";
import type { Mark } from "@/lib/marks";

export type MarkScope = "portfolio" | "asesorias";

interface MarksApi {
  scope: MarkScope;
  face: Expression;
  marks: Mark[];
  count: number;
  has: (id: string) => boolean;
  toggle: (mark: Mark) => void;
  replaceGroup: (mark: Mark) => void;
  clear: () => void;
}

const EMPTY: MarksApi = {
  scope: "portfolio",
  face: "logo",
  marks: [],
  count: 0,
  has: () => false,
  toggle: () => {},
  replaceGroup: () => {},
  clear: () => {},
};

const Ctx = createContext<MarksApi | null>(null);

function storageKey(scope: MarkScope): string {
  return `ear-marks-${scope}`;
}

function isMark(value: unknown): value is Mark {
  if (!value || typeof value !== "object") return false;
  const mark = value as Mark;
  return (
    typeof mark.id === "string" &&
    typeof mark.label === "string" &&
    (mark.group === "problem" || mark.group === "business" || mark.group === "topic")
  );
}

export function MarksProvider({
  scope,
  face,
  children,
}: {
  scope: MarkScope;
  face: Expression;
  children: ReactNode;
}) {
  const [marks, setMarks] = useState<Mark[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- sessionStorage is read after hydration */
    try {
      const raw = JSON.parse(sessionStorage.getItem(storageKey(scope)) || "[]") as unknown;
      if (Array.isArray(raw)) setMarks(raw.filter(isMark));
    } catch {
      /* private mode */
    }
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [scope]);

  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem(storageKey(scope), JSON.stringify(marks));
    } catch {
      /* private mode */
    }
  }, [marks, ready, scope]);

  const toggle = useCallback((mark: Mark) => {
    setMarks((current) =>
      current.some((item) => item.id === mark.id)
        ? current.filter((item) => item.id !== mark.id)
        : [...current, mark]
    );
  }, []);

  const replaceGroup = useCallback((mark: Mark) => {
    setMarks((current) => {
      const rest = current.filter((item) => item.group !== mark.group);
      if (current.some((item) => item.id === mark.id)) return rest;
      return [...rest, mark];
    });
  }, []);

  const clear = useCallback(() => setMarks([]), []);
  const has = useCallback((id: string) => marks.some((item) => item.id === id), [marks]);

  return (
    <Ctx.Provider value={{ scope, face, marks, count: marks.length, has, toggle, replaceGroup, clear }}>
      {children}
    </Ctx.Provider>
  );
}

export function useMarks(): MarksApi {
  return useContext(Ctx) ?? EMPTY;
}
