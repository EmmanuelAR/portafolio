import { CASE_ENTRIES, SHOW_CASES, landingCopy } from "@/lib/asesoriaLanding";
import type { Lang } from "@/lib/i18n";

/**
 * Ready for Wilson Barbershop and Cerebox. Renders nothing while SHOW_CASES is false.
 * Entries stay empty: no quotes, metrics, or results until the owner authorizes them.
 */
export default function CasesSection({
  lang,
  enabled = SHOW_CASES,
}: {
  lang: Lang;
  enabled?: boolean;
}) {
  if (!enabled) return null;
  const copy = landingCopy(lang);
  return (
    <section id="casos" aria-labelledby="casos-title">
      <h2 id="casos-title" className="text-2xl font-medium tracking-tight-brand text-balance">
        {copy.casesTitle}
      </h2>
      <ul className="mt-6 grid gap-4">
        {CASE_ENTRIES.map((entry) => (
          <li key={entry.key} data-case={entry.key} className="rounded-[4px] border border-ink/10 p-5">
            <p className="mono-label">{entry.key}</p>
            {entry.quote ? <blockquote>{entry.quote}</blockquote> : null}
            {entry.body ? <p>{entry.body}</p> : null}
            {entry.metric ? <p>{entry.metric}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
