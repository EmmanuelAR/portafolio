import type { ReactNode } from "react";

/**
 * Renders brand highlight markup from content strings:
 *   ==word==        -> blue marker
 *   ==esc:word==    -> underlined button that restarts the intro
 *
 * Marks carry `data-draw` so GSAP can animate them in when JS is present.
 */
const TOKEN = /==(?:(esc):)?(.+?)==/g;

export default function Marked({
  text,
  draw = true,
}: {
  text: string;
  draw?: boolean;
}) {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    const kind = m[1];
    if (kind === "esc") {
      out.push(
        <button key={i++} type="button" data-restart className="cursor-pointer underline underline-offset-4">
          {m[2]}
        </button>
      );
    } else {
      out.push(
        <mark key={i++} className="hl" data-draw={draw ? "" : undefined}>
          {m[2]}
        </mark>
      );
    }
    last = start + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
