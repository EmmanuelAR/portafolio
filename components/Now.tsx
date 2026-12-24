"use client";

import Link from "next/link";
import { content } from "@/lib/content";
import { useLang, useLinkWithLang } from "@/lib/i18n";
import Section from "./Section";

/** Only what the cases above don't already say. */
export default function Now() {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const c = content[lang].now;
  return (
    <Section index="03" label={c.heading}>
      <ul data-reveal className="grid gap-8 sm:grid-cols-2 sm:gap-10">
        {c.items.map((item) => (
          <li key={item.title}>
            <h3 className="text-h3 font-semibold text-balance">
              {item.href ? (
                <Link
                  href={linkWithLang(item.href)}
                  className="underline decoration-ink-3 underline-offset-4 hover:decoration-ink"
                >
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </h3>
            <p className="mt-1 max-w-[36ch] text-ink-2">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
