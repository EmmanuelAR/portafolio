import type { ReactNode } from "react";
import type { Expression } from "./Avatar";

/**
 * Editorial section: sticky mono label on the left, content on the right,
 * hairline on top. Gutters match the nav / hero / talk / footer shell.
 */
export default function Section({
  id,
  index,
  label,
  face,
  children,
  className = "",
}: {
  id?: string;
  index: string;
  label: string;
  face?: Expression;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} data-face={face} className={`border-t border-line scroll-mt-20 ${className}`}>
      <div className="shell grid gap-y-6 py-16 sm:py-24 md:grid-cols-[minmax(9rem,12rem)_minmax(0,1fr)] md:gap-x-12 md:py-28">
        <div className="md:sticky md:top-24 md:self-start">
          <h2 className="mono-label" data-reveal>
            <span aria-hidden className="text-ink-3">
              {index}
              <span className="mx-2">—</span>
            </span>
            {label}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
