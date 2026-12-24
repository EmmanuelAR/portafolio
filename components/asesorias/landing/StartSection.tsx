import type { LandingCopy } from "@/lib/asesoriaLanding";
import SectionTitle from "./SectionTitle";

/** Three steps, in the order they happen. The call itself is offered right below, in packages. */
export default function StartSection({ copy }: { copy: LandingCopy }) {
  return (
    <>
      <SectionTitle>{copy.startTitle}</SectionTitle>
      <ol className="mt-10 grid list-none gap-8 sm:mt-14 lg:grid-cols-3 lg:gap-12">
        {copy.start.map((step, index) => (
          <li key={step.title} className="border-t border-[var(--asesoria-ink)] pt-5">
            <p className="mono-label" aria-hidden>
              {index + 1}
            </p>
            <h3 className="mt-3 text-xl font-medium tracking-tight-brand">{step.title}</h3>
            <p className="mt-2 max-w-[42ch] text-base leading-relaxed text-secondary">{step.body}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
