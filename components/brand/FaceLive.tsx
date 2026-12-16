"use client";

import { Face } from "./Face";
import { useExpression } from "./useExpression";

export function FaceLive({ priority = false }: { priority?: boolean }) {
  const expression = useExpression();
  return <Face expression={expression} priority={priority} />;
}
