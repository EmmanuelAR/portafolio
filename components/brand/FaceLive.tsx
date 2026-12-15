"use client";

import { Face } from "./Face";
import { useExpression } from "./useExpression";
import { useLang } from "@/lib/i18n";
import { useMarks } from "@/components/marker/MarksProvider";

export function FaceLive({ priority = false }: { priority?: boolean }) {
  const expression = useExpression();
  return <Face expression={expression} priority={priority} />;
}

export function MarkCount() {
  const { count } = useMarks();
  const { lang } = useLang();
  if (count === 0) return null;
  const label =
    lang === "es" ? (count === 1 ? "1 marca" : `${count} marcas`) : count === 1 ? "1 mark" : `${count} marks`;
  return (
    <span className="mono-label tabular-nums" aria-label={label}>
      {count}
    </span>
  );
}
