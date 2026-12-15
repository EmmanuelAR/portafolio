"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { useLang, useLinkWithLang } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/asesorias";
import { captureUtm, headlineVariant, trackAdvisory } from "@/lib/asesoriaAnalytics";
import {
  DEMO_MEDIA_SRC,
  HEADLINE_A,
  HEADLINE_B,
  landingCopy,
  whatsappMessage,
  type MessageKey,
} from "@/lib/asesoriaLanding";
import CasesSection from "./CasesSection";
import EmmanuelPhoto from "./EmmanuelPhoto";
import HeroVideo from "./HeroVideo";
import InstagramReel from "./InstagramReel";
import MediaSlot from "./MediaSlot";
import SavingsCalculator from "./SavingsCalculator";

function Wa({
  href,
  label,
  buttonId,
  location,
  packageId = "",
  type = "whatsapp",
  className,
  contact = true,
}: {
  href: string;
  label: string;
  buttonId: string;
  location: string;
  packageId?: string;
  type?: string;
  className: string;
  contact?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() =>
        trackAdvisory("cta_click", { button_id: buttonId, package: packageId, location, type }, { contact })
      }
    >
      {label}
    </a>
  );
}

function Section({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        trackAdvisory("section_view", { section: id, button_id: id, location: id });
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [id]);

  return (
    <section ref={ref} id={id} className="mt-14 border-t border-ink/10 pt-12 sm:mt-20 sm:pt-16">
      <p className="mono-label">
        <span aria-hidden className="text-ink/35">
          {index}
        </span>
        <span aria-hidden className="mx-2 text-ink/25">
          —
        </span>
        {label}
      </p>
      <h2 className="mt-4 max-w-[24ch] text-3xl font-medium tracking-tight-brand text-balance sm:text-4xl">
        {title}
      </h2>
      <div className="mt-6 min-w-0">{children}</div>
    </section>
  );
}

export default function CommercialLanding({ disclaimers }: { disclaimers: string[] }) {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const copy = landingCopy(lang);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    captureUtm();
    const variant = headlineVariant();
    if (variant === "b" && headlineRef.current) headlineRef.current.textContent = HEADLINE_B[lang];
    if (typeof IntersectionObserver === "undefined") return;
    const observers = ["hero", "cta-final"].map((id) => {
      const node = document.getElementById(id);
      if (!node) return null;
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer.disconnect();
          trackAdvisory("section_view", { section: id, button_id: id, location: id });
        },
        { threshold: 0.3 }
      );
      observer.observe(node);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, [lang]);

  const href = (key: MessageKey) => whatsappUrl(whatsappMessage(lang, key));

  return (
    <main className="shell overflow-x-clip pb-24 pt-[4.75rem] sm:pb-32 sm:pt-32">
      <section id="hero">
        <p className="mono-label">
          <span aria-hidden className="text-ink/35">
            01
          </span>
          <span aria-hidden className="mx-2 text-ink/25">
            —
          </span>
          {copy.sections.hero}
        </p>
        <p className="mono-label mt-3 max-w-[28ch] text-balance">{copy.kicker}</p>
        <h1
          ref={headlineRef}
          className="mt-3 max-w-[18ch] text-[1.65rem] font-medium leading-[1.08] tracking-brand text-balance sm:text-5xl"
        >
          {HEADLINE_A[lang]}
        </h1>
        <p className="mt-3 max-w-[46ch] text-[0.95rem] leading-snug text-ink/80 sm:text-lg">{copy.subtitle}</p>
        <div className="mt-4 w-full max-w-sm">
          <Wa
            href={href("hero")}
            label={copy.primaryCta}
            buttonId="hero_primary"
            location="hero"
            className="btn btn-primary w-full"
          />
        </div>
        <a
          href="#paquetes"
          className="mt-3 inline-block text-sm text-ink/70 underline underline-offset-4"
          onClick={() =>
            trackAdvisory(
              "cta_click",
              { button_id: "hero_included", package: "", location: "hero", type: "anchor" },
              { contact: false }
            )
          }
        >
          {copy.includedLink}
        </a>
        <p className="mt-3 max-w-[40ch] text-sm leading-snug text-ink/70">{copy.support}</p>
        <HeroVideo label={copy.heroVideoLabel} />
      </section>

      <Section id="problemas" index="02" label={copy.sections.problems} title={copy.problemsTitle}>
        <ul className="max-w-[48ch] space-y-3 text-lg leading-snug text-ink/80">
          {copy.problems.map((item) => (
            <li key={item} className="flex min-w-0 gap-3">
              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
              <span className="min-w-0">{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[42ch] text-lg leading-snug text-ink">{copy.problemsClose}</p>
      </Section>

      <Section id="demos" index="03" label={copy.sections.demos} title={copy.demosTitle}>
        <div className="grid min-w-0 gap-5">
          {copy.demos.map((demo) => (
            <article key={demo.id} className="min-w-0 rounded-[4px] border border-ink/10 p-5 sm:p-6">
              <p className="mono-label">{copy.illustrative}</p>
              <h3 className="mt-3 text-xl font-medium tracking-tight-brand">{demo.name}</h3>
              <MediaSlot src={DEMO_MEDIA_SRC[demo.id]} label={copy.sequencePending} kind="sequence" />
              <DemoBlock label={copy.labels.problem} text={demo.problem} />
              <h4 className="mt-4 text-sm font-medium text-ink">{copy.labels.steps}</h4>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-base leading-snug text-ink/75">
                {demo.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <DemoBlock label={copy.labels.expected} text={demo.expected} />
              <DemoBlock label={copy.labels.needs} text={demo.needs} />
              {demo.chat.length > 0 ? (
                <div className="mt-4 space-y-2 rounded-[4px] bg-ink/[0.03] p-4" aria-label={copy.illustrative}>
                  {demo.chat.map(([who, line]) => (
                    <p key={line} className="text-sm leading-snug text-ink/80">
                      <span className="font-medium text-ink">{who}: </span>
                      {line}
                    </p>
                  ))}
                </div>
              ) : null}
              <Link
                href={linkWithLang(`/asesorias/${demo.id}`)}
                className="mt-4 inline-block text-sm text-ink underline underline-offset-4"
                onClick={() =>
                  trackAdvisory(
                    "cta_click",
                    { button_id: `demo_page_${demo.id}`, package: "", location: "demos", type: "link" },
                    { contact: false }
                  )
                }
              >
                {copy.pageLink[demo.id]}
              </Link>
              <div className="mt-4 w-full max-w-sm">
                <Wa
                  href={href(demo.id)}
                  label={copy.discoverCta}
                  buttonId={`demo_${demo.id}`}
                  location="demos"
                  className="btn btn-primary w-full"
                />
              </div>
            </article>
          ))}
        </div>
        <InstagramReel lang={lang} />
      </Section>

      <Section id="calculadora" index="04" label={copy.sections.calculator} title={copy.calculatorTitle}>
        <SavingsCalculator
          copy={copy}
          cta={
            <Wa
              href={href("hero")}
              label={copy.discoverCta}
              buttonId="calculator"
              location="calculadora"
              className="btn btn-primary w-full"
            />
          }
        />
      </Section>

      <Section id="sobre-emmanuel" index="05" label={copy.sections.about} title={copy.aboutTitle}>
        <p className="max-w-[46ch] text-lg leading-snug text-ink/80">{copy.aboutLead}</p>
        <div className="mt-6 grid min-w-0 items-start gap-6 sm:grid-cols-[18rem_minmax(0,1fr)]">
          <EmmanuelPhoto sizes="(min-width: 640px) 192px, 70vw" />
          <div className="min-w-0">
            <p className="max-w-[46ch] text-lg leading-snug text-ink/80">{copy.bio}</p>
            <blockquote className="mt-4 max-w-[46ch] border-l border-ink/15 pl-4 text-lg leading-snug text-ink">
              “{copy.quote}”
            </blockquote>
          </div>
        </div>
        <h3 className="mt-8 text-lg font-medium">{copy.projectsTitle}</h3>
        <ul className="mt-4 grid min-w-0 gap-4 sm:grid-cols-2">
          {copy.projects.map((project) => (
            <li key={project.name} className="min-w-0 rounded-[4px] border border-ink/10 p-5">
              <h3 className="text-lg font-medium">
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <p className="mt-2 text-sm leading-snug text-ink/70">{project.problem}</p>
              <p className="mt-2 text-sm leading-snug text-ink/80">{project.contribution}</p>
            </li>
          ))}
        </ul>
        <CasesSection lang={lang} />
      </Section>

      <Section id="paquetes" index="06" label={copy.sections.packages} title={copy.packagesTitle}>
        <div id="que-incluye" className="rounded-[4px] border border-ink/10 p-5 sm:p-6">
          <h3 className="text-lg font-medium">{copy.includesTitle}</h3>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-medium">{copy.includesHeading}</h4>
              <Bullet items={copy.includes} />
            </div>
            <div>
              <h4 className="text-sm font-medium">{copy.excludesHeading}</h4>
              <Bullet items={copy.excludes} />
            </div>
          </div>
          <p className="mt-4 text-sm leading-snug text-ink/75">
            <span className="font-medium text-ink">{copy.fitTitle}. </span>
            {copy.fit}
          </p>
          <p className="mt-2 text-sm leading-snug text-ink/75">
            <span className="font-medium text-ink">{copy.prepareTitle}. </span>
            {copy.prepare}
          </p>
        </div>
        <div className="mt-6 grid min-w-0 gap-4 lg:grid-cols-2">
          {copy.packages.map((pack) => (
            <article
              key={pack.id}
              className={`min-w-0 rounded-[4px] border p-5 sm:p-6 ${"recommended" in pack && pack.recommended ? "border-ink" : "border-ink/10"}`}
            >
              {"recommended" in pack && pack.recommended ? <p className="mono-label">{copy.recommended}</p> : null}
              <h3 className="mt-2 text-xl font-medium tracking-tight-brand">{pack.name}</h3>
              <Bullet items={pack.items} />
              <div className="mt-5 w-full">
                <Wa
                  href={href(pack.message)}
                  label={copy.primaryCta}
                  buttonId={`package_${pack.id}`}
                  packageId={pack.id}
                  location="paquetes"
                  className="btn btn-primary w-full"
                />
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 max-w-xl">
          <h3 className="text-lg font-medium">{copy.reserveTitle}</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-snug text-ink/80">
            {copy.reserve.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="mt-5 w-full max-w-sm">
            <Wa
              href={href("book")}
              label={copy.bookCta}
              buttonId="book_session"
              packageId="session"
              location="paquetes"
              className="btn btn-primary w-full"
            />
          </div>
        </div>
      </Section>

      <Section id="como-funciona" index="07" label={copy.sections.how} title={copy.howTitle}>
        <ol className="grid list-none gap-4 sm:grid-cols-3">
          {copy.steps.map((step, index) => (
            <li key={step} className="min-w-0 rounded-[4px] border border-ink/10 p-5">
              <span className="mono-label">{index + 1}</span>
              <p className="mt-3 text-lg leading-snug text-ink/80">{step}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-ink/60">{copy.howNote}</p>
        <p className="mt-6 max-w-[48ch] text-lg leading-snug text-ink/80">
          {copy.exploratoryLead}{" "}
          <a
            href={href("exploratory")}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
            onClick={() =>
              trackAdvisory(
                "cta_click",
                {
                  button_id: "how_exploratory",
                  package: "",
                  location: "como_funciona",
                  type: "llamada_exploratoria",
                },
                { contact: true }
              )
            }
          >
            {copy.exploratoryLink}
          </a>{" "}
          {copy.exploratoryTail}
        </p>
        <p className="mt-2 max-w-[48ch] text-base leading-snug text-ink/70">{copy.exploratoryDetail}</p>
      </Section>

      <Section id="faq" index="08" label={copy.sections.faq} title={copy.faqTitle}>
        <div className="max-w-[48ch] divide-y divide-ink/10 border-y border-ink/10">
          {copy.faq.map((item) => (
            <details key={item.question} className="group py-4">
              <summary className="cursor-pointer marker:text-ink/40">
                <h3 className="inline text-lg font-medium leading-snug text-ink">{item.question}</h3>
              </summary>
              <p className="mt-2 text-lg leading-snug text-ink/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <section id="cta-final" className="mt-14 border-t border-ink/10 pt-12 sm:mt-20 sm:pt-16">
        <p className="mono-label">
          <span aria-hidden className="text-ink/35">
            09
          </span>
          <span aria-hidden className="mx-2 text-ink/25">
            —
          </span>
          {copy.sections.final}
        </p>
        <h2 className="mt-4 max-w-[20ch] text-3xl font-medium tracking-tight-brand text-balance sm:text-4xl">
          {copy.finalTitle}
        </h2>
        <p className="mt-4 max-w-[42ch] text-lg leading-snug text-ink/80">{copy.finalBody}</p>
        <div className="mt-6 flex w-full max-w-sm flex-col gap-3">
          <Wa
            href={href("hero")}
            label={copy.primaryCta}
            buttonId="final_primary"
            location="final"
            className="btn btn-primary w-full"
          />
          <Wa
            href={href("exploratory")}
            label={copy.exploratoryCta}
            buttonId="final_secondary"
            location="final_secondary"
            type="llamada_exploratoria"
            className="btn btn-secondary w-full"
          />
        </div>
        <ul className="mt-10 max-w-[52ch] space-y-3 text-sm leading-relaxed text-ink/45">
          {disclaimers.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <Link
          href="/material"
          rel="nofollow"
          className="mt-6 inline-block text-sm text-ink/45 underline underline-offset-4 transition-colors hover:text-ink"
        >
          Material
        </Link>
      </section>
    </main>
  );
}

function DemoBlock({ label, text }: { label: string; text: string }) {
  return (
    <p className="mt-4 text-base leading-snug text-ink/80">
      <span className="font-medium text-ink">{label}. </span>
      {text}
    </p>
  );
}

function Bullet({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm leading-snug text-ink/75">
      {items.map((item) => (
        <li key={item} className="flex min-w-0 gap-2">
          <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}
