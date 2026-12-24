"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { content, LINKS, TOP_LANGUAGES } from "@/lib/content";
import type { ContributionData } from "@/lib/github";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import Section from "./Section";
import CountUp from "./CountUp";

/** From no activity to the busiest days, in the brand blue. */
const LEVELS = [
  "var(--color-line)",
  "color-mix(in srgb, var(--color-blue) 55%, var(--color-paper))",
  "var(--color-blue)",
  "color-mix(in srgb, var(--color-blue) 65%, var(--color-ink))",
  "color-mix(in srgb, var(--color-blue) 30%, var(--color-ink))",
];

export default function GitHubGrid({ data }: { data: ContributionData }) {
  const { lang } = useLang();
  const c = content[lang];
  const grid = useRef<HTMLDivElement>(null);
  const langs = data.languages?.length ? data.languages : TOP_LANGUAGES;

  // Cells sweep in left→right once the grid scrolls into view.
  useGSAP(
    () => {
      if (!grid.current) return;
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-week]", {
          opacity: 0,
          y: 6,
          duration: 0.5,
          ease: "power2.out",
          stagger: { each: 0.012 },
          scrollTrigger: { trigger: grid.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: grid, dependencies: [data.weeks.length] }
  );

  const nf = new Intl.NumberFormat(lang === "es" ? "es-CR" : "en-US");

  return (
    <Section index="06" label={c.github.heading}>
      <div data-reveal className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <p className="text-h3 font-semibold">
          <CountUp value={data.total} text={nf.format(data.total)} />
          <span className="ml-2 text-base font-normal text-ink-2">{c.github.contributions}</span>
        </p>
        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener"
          className="link-grow inline-flex min-h-11 items-center font-mono text-xs text-ink-2 hover:text-ink"
        >
          @EmmanuelAR ↗
        </a>
      </div>

      <div ref={grid} data-reveal className="mt-5 min-w-0 overflow-x-auto">
        {data.weeks.length === 0 ? (
          <p className="font-mono text-xs text-ink-3">{c.github.unavailable}</p>
        ) : (
          <div
            className="grid gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${data.weeks.length}, minmax(0, 1fr))` }}
          >
            {data.weeks.map((week, wi) => (
              <div key={wi} data-week className="grid grid-rows-7 gap-[3px]">
                {week.map((day, di) => (
                  <div
                    key={di}
                    title={day.date.startsWith("pad") ? "" : `${day.date}: ${day.count}`}
                    className="aspect-square w-full rounded-[2px]"
                    style={{
                      backgroundColor: day.date.startsWith("pad") ? "transparent" : LEVELS[day.level],
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      <div data-reveal className="mt-5 grid gap-3 font-mono text-xs tracking-wide text-ink-2 sm:grid-cols-2">
        {data.stats && (
          <p className="leading-relaxed">
            {nf.format(data.stats.commits)} {c.github.commits}
            <span className="mx-2 text-ink-3">·</span>
            {nf.format(data.stats.pullRequests)} {c.github.prs}
            {data.stats.currentStreak >= 7 && (
              <>
                <span className="mx-2 text-ink-3">·</span>
                {c.github.streak(data.stats.currentStreak)}
              </>
            )}
          </p>
        )}
        <p className="leading-relaxed">
          <span className="text-ink-3">{c.github.topLangs}: </span>
          {langs.join(", ").toLowerCase()}
        </p>
      </div>
    </Section>
  );
}
