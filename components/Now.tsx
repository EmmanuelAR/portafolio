"use client";

import { useLang } from "@/lib/i18n";
import { content } from "@/lib/content";
import Section from "./Section";
import Marked from "./Marked";
import { Markable } from "./marker/Markable";

export default function Now() {
  const { lang } = useLang();
  const c = content[lang];
  return (
    <Section index="01" label={c.now.heading}>
      <ol className="divide-y divide-ink/10">
        {c.now.items.map((item, i) => (
          <li key={item.topic} data-reveal data-reveal-delay={String(i * 0.06)}>
            <div className="flex flex-col gap-2 py-6 sm:flex-row sm:gap-8 sm:py-7">
              <span className="mono-label w-28 shrink-0 pt-[0.55em] sm:w-32">{item.status}</span>
              <span className="min-w-0 text-lead wrap-anywhere">
                <Markable id={`topic-${item.topic}`} label={item.topic} group="topic">
                  {item.topic}
                </Markable>
                <Marked text={item.text.startsWith(",") ? item.text : ` ${item.text}`} />
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener"
                    aria-label={item.topic}
                    className="ml-2 inline-flex min-h-11 min-w-11 items-center text-ink/40 transition-colors hover:text-ink"
                  >
                    <span aria-hidden>↗</span>
                  </a>
                )}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
