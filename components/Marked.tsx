import type { ReactNode } from "react";

const TOKEN = /==(.+?)==/g;

/**
 * Renders `==word==` as a blue marker stroke. Marks carry `data-draw` so GSAP
 * can draw them in; pass `draw={false}` where nothing animates them.
 */
export default function Marked({ text, draw = true }: { text: string; draw?: boolean }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    if (match.index > last) out.push(text.slice(last, match.index));
    out.push(
      <mark key={match.index} className="hl" data-draw={draw ? "" : undefined}>
        {match[1]}
      </mark>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
