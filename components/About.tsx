"use client";

import { content } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import Section from "./Section";

export default function About() {
  const { lang } = useLang();
  const c = content[lang].about;
  const [first, ...rest] = c.paragraphs;
  return (
    <Section id="about" index="02" label={c.heading}>
      <p data-reveal className="max-w-[24ch] text-title font-semibold text-balance">
        {first}
      </p>
      {rest.map((paragraph) => (
        <p key={paragraph} data-reveal className="mt-6 max-w-[46ch] text-lead text-ink-2">
          {paragraph}
        </p>
      ))}
    </Section>
  );
}
