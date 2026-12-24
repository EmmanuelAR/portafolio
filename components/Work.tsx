"use client";

import { content, type CaseStudy, type SiteContent } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import CaseDiagram from "./CaseDiagram";
import Section from "./Section";
import { Markable } from "./marker/Markable";

function Case({ item, labels }: { item: CaseStudy; labels: SiteContent["work"]["labels"] }) {
  const host = item.url?.replace("https://", "").replace(/\/.*$/, "");
  const rows = [
    [labels.problem, item.problem],
    [labels.did, item.did],
    [labels.result, item.result],
  ];
  return (
    <article
      data-reveal
      className="grid gap-x-12 gap-y-6 border-t border-line py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,24rem)]"
    >
      <div>
        <h3 className="text-title font-semibold">
          <Markable id={`topic-${item.id}`} label={item.name} group="topic">
            {item.name}
          </Markable>
        </h3>
        <p className="mt-1 flex flex-wrap items-center gap-x-4 text-ink-2">
          {item.role}
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink"
            >
              {host}
            </a>
          )}
        </p>
        <dl className="mt-5 grid max-w-[58ch] gap-5">
          {rows.map(([label, text]) => (
            <div key={label} className="grid gap-1 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
              <dt className="mono-label sm:pt-[0.3em]">{label}</dt>
              <dd className={label === labels.result ? "font-semibold" : "text-ink-2"}>{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 font-mono text-xs leading-normal text-ink-3 sm:ml-[7.5rem]">{item.tech}</p>
      </div>
      <CaseDiagram id={item.id} caption={item.caption} />
    </article>
  );
}

export default function Work() {
  const { lang } = useLang();
  const c = content[lang].work;
  return (
    <Section id="work" index="01" label={c.heading} face="serious">
      <p data-reveal className="mb-8 max-w-[48ch] text-ink-2">
        {c.hint}
      </p>
      {c.cases.map((item) => (
        <Case key={item.id} item={item} labels={c.labels} />
      ))}
      <div data-reveal className="border-t border-line pt-8">
        <h3 className="text-h3 font-semibold">{c.experimentsHeading}</h3>
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 sm:gap-10">
          {c.projects.map((project) => (
            <li key={project.name}>
              <h4 className="font-semibold">
                <Markable id={`topic-${project.name}`} label={project.name} group="topic">
                  {project.name}
                </Markable>
              </h4>
              <p className="text-ink-2">{project.blurb}</p>
              <p className="mt-2 font-mono text-xs text-ink-3">{project.stack}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
