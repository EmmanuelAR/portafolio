"use client";

import Link from "next/link";
import { useLang, useLinkWithLang } from "@/lib/i18n";
import { content, LINKS, SOCIALS } from "@/lib/content";
import { composeCallNotes, composeMailto } from "@/lib/marks";
import { useMagnetic } from "@/lib/useMagnetic";
import { useMarks } from "./marker/MarksProvider";
import BookCall from "./BookCall";
import Marked from "./Marked";

export default function Talk() {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const c = content[lang];
  const { marks } = useMarks();
  const topics = marks.filter((mark) => mark.group === "topic").map((mark) => mark.label);
  const notes = composeCallNotes(topics, lang);
  const emailRef = useMagnetic<HTMLAnchorElement>(5);

  return (
    <section id="talk" data-face="smile" className="border-t border-line scroll-mt-20">
      <div className="shell py-20 sm:py-28 lg:py-36">
        <h2
          data-reveal
          className="max-w-[16ch] text-display font-semibold text-balance wrap-anywhere"
        >
          <Marked text={c.talk.heading} />
        </h2>
        <p data-reveal className="mt-6 max-w-[36ch] text-lead text-ink-2 sm:mt-8">
          {c.talk.body}
        </p>

        {topics.length > 0 && (
          <p data-reveal className="mono-label mt-8">
            {lang === "es" ? "marcaste" : "you marked"}: {topics.join(", ")}
          </p>
        )}

        <div data-reveal className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
          <BookCall notes={notes} className="btn btn-primary w-full sm:w-auto" />
          <a ref={emailRef} href={composeMailto(LINKS.email, notes, lang)} className="btn btn-secondary w-full sm:w-auto">
            {c.cta.email}
          </a>
          <Link
            href={linkWithLang("/asesorias")}
            className="link-grow inline-flex min-h-11 items-center text-base text-ink-2 hover:text-ink"
          >
            {c.cta.asesorias}
          </Link>
        </div>

        <div data-reveal className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-1 sm:mt-16">
          <span className="mono-label">{c.talk.socialsLabel}</span>
          <ul className="flex flex-wrap gap-x-5">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className="link-grow inline-flex min-h-11 min-w-11 items-center text-base text-ink-2 hover:text-ink"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
