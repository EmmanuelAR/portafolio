"use client";

import { content } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import Section from "./Section";

export default function Skills() {
  const { lang } = useLang();
  const c = content[lang].skills;
  return (
    <Section index="05" label={c.heading}>
      <dl data-reveal className="grid gap-4">
        {c.groups.map((group) => (
          <div key={group.label} className="grid gap-x-6 sm:grid-cols-[10rem_minmax(0,1fr)]">
            <dt className="text-ink-3">{group.label}</dt>
            <dd>{group.items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
