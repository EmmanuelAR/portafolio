"use client";

import { content } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import Section from "./Section";

/** Oldest first, so it reads as a story. The numbers live in the cases. */
export default function Story() {
  const { lang } = useLang();
  const c = content[lang].story;
  return (
    <Section id="story" index="04" label={c.heading}>
      <ol data-reveal className="border-l border-ink-3">
        {c.milestones.map((item) => (
          <li
            key={item.title}
            className="relative grid gap-1 pb-8 pl-6 last:pb-0 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6"
          >
            <span aria-hidden className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-ink" />
            <span className="font-mono text-sm leading-normal text-ink-3 sm:pt-0.5">{item.date}</span>
            <div>
              <h3 className="text-h3 font-semibold">{item.title}</h3>
              <p className="text-ink-2">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
