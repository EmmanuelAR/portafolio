"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { useLang, useLinkWithLang } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/asesorias";
import { captureUtm, headlineVariant, trackAdvisory } from "@/lib/asesoriaAnalytics";
import {
  HEADLINE_A,
  HEADLINE_B,
  landingCopy,
  whatsappMessage,
  type LandingCopy,
  type MessageKey,
} from "@/lib/asesoriaLanding";
import EmmanuelPhoto from "./EmmanuelPhoto";
import HeroVideo from "./HeroVideo";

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
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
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
    <section ref={ref} id={id} className="py-16 sm:py-24 lg:py-32">
      <h2 className="max-w-[22ch] text-3xl font-medium tracking-tight-brand text-balance sm:text-5xl">{title}</h2>
      {intro ? <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-ink/75">{intro}</p> : null}
      <div className="mt-10 sm:mt-14">{children}</div>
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
    <main className="shell overflow-x-clip pb-8 pt-[4.75rem] sm:pt-32">
      <section id="hero" className="pb-8 lg:pb-16">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(240px,380px)] lg:gap-16">
          <div>
            <p className="mono-label max-w-[36ch]">{copy.kicker}</p>
            <h1
              ref={headlineRef}
              className="mt-5 max-w-[16ch] text-[2rem] font-medium leading-[1.12] tracking-brand text-balance sm:text-6xl"
            >
              {HEADLINE_A[lang]}
            </h1>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink/80">{copy.subtitle}</p>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-ink/60">{copy.support}</p>
            <div className="mt-8 flex flex-col items-start gap-4">
              <Wa
                href={href("hero")}
                label={copy.primaryCta}
                buttonId="hero_primary"
                location="hero"
                className="btn btn-primary"
              />
              <a
                href="#sesion"
                className="text-sm text-ink/70 underline underline-offset-4"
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
            </div>
          </div>
          <HeroVideo label={copy.heroVideoLabel} />
        </div>
      </section>

      <Section id="problemas" title={copy.problemsTitle}>
        <ol className="grid list-none gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {copy.problems.map((item, index) => (
            <li key={item} className="max-w-[28ch]">
              <span className="mono-label">{index + 1}</span>
              <p className="mt-3 text-lg leading-relaxed text-ink/80">{item}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-[42ch] text-lg leading-relaxed text-ink">{copy.problemsClose}</p>
      </Section>

      <Section id="demos" title={copy.demosTitle} intro={copy.demosIntro}>
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-10">
          {copy.demos.map((demo) => (
            <article key={demo.id} className="max-w-[36ch]">
              <p className="mono-label">{copy.illustrative}</p>
              <h3 className="mt-4 text-xl font-medium tracking-tight-brand">
                <Link
                  href={linkWithLang(`/asesorias/${demo.id}`)}
                  className="underline underline-offset-4"
                  onClick={() =>
                    trackAdvisory(
                      "cta_click",
                      { button_id: `demo_page_${demo.id}`, package: "", location: "demos", type: "link" },
                      { contact: false }
                    )
                  }
                >
                  {demo.name}
                </Link>
              </h3>
              <p className="mt-4 text-base leading-relaxed text-ink/80">
                <span className="font-medium text-ink">{lang === "en" ? "Problem" : "Problema"}. </span>
                {demo.problem}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink/80">
                <span className="font-medium text-ink">{lang === "en" ? "Solution" : "Solución"}. </span>
                {demo.solution}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-12">
          <Wa
            href={href("hero")}
            label={copy.discoverCta}
            buttonId="demo_discover"
            location="demos"
            className="btn btn-primary"
          />
        </div>
      </Section>

      <Section id="sobre-emmanuel" title={copy.aboutTitle} intro={copy.aboutLead}>
        <div className="grid items-start gap-10 sm:grid-cols-[18rem_minmax(0,1fr)] sm:gap-14">
          <div className="max-w-sm">
            <EmmanuelPhoto sizes="(min-width: 640px) 288px, 100vw" />
          </div>
          <div className="min-w-0">
            <p className="max-w-[46ch] text-lg leading-relaxed text-ink/80">{copy.bio}</p>
            <blockquote className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink">“{copy.quote}”</blockquote>
            <h3 className="mt-12 text-lg font-medium">{copy.projectsTitle}</h3>
            <ul className="mt-6 space-y-5">
              {copy.projects.map((project) => (
                <li key={project.name} className="max-w-[52ch]">
                  <p className="font-medium">
                    {project.href ? (
                      <a href={project.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                        {project.name}
                      </a>
                    ) : (
                      project.name
                    )}
                    <span className="font-normal text-ink/75">. {project.line}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="paquetes" title={copy.packagesTitle} intro={copy.packagesNote}>
        <div className="grid gap-12 sm:grid-cols-2 xl:grid-cols-4 xl:gap-8">
          {copy.packages.map((pack) => (
            <article key={pack.id} className="max-w-[32ch]">
              <p className="mono-label mb-3">
                {"recommended" in pack && pack.recommended ? copy.recommended : copy.packageLabel}
              </p>
              <h3 className="text-xl font-medium tracking-tight-brand">{pack.name}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink/75">{pack.line}</p>
              <Wa
                href={href(pack.message)}
                label={copy.primaryCta}
                buttonId={`package_${pack.id}`}
                packageId={pack.id}
                location="paquetes"
                className={`mt-6 inline-flex ${"recommended" in pack && pack.recommended ? "btn btn-primary" : "text-sm text-ink underline underline-offset-4"}`}
              />
            </article>
          ))}
        </div>
        <a href="#sesion" className="mt-12 inline-block text-sm text-ink/70 underline underline-offset-4">
          {copy.includedLink}
        </a>
      </Section>

      <Section id="sesion" title={copy.sessionTitle} intro={copy.sessionIntro}>
        <div className="grid gap-12 sm:grid-cols-2 sm:gap-16">
          <div>
            <h3 className="text-lg font-medium">{copy.includesHeading}</h3>
            <ul className="mt-4 max-w-[42ch] space-y-3 text-base leading-relaxed text-ink/80">
              {copy.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium">{copy.excludesHeading}</h3>
            <ul className="mt-4 max-w-[42ch] space-y-3 text-base leading-relaxed text-ink/80">
              {copy.excludes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 max-w-[52ch] text-sm leading-relaxed text-ink/60">{copy.sessionNote}</p>
        <div className="mt-12">
          <Wa
            href={href("session")}
            label={copy.primaryCta}
            buttonId="session_primary"
            packageId="session"
            location="sesion"
            className="btn btn-primary"
          />
        </div>
      </Section>

      <StartSection copy={copy} primaryHref={href("book")} exploratoryHref={href("exploratory")} />

      <Section id="grok" title={copy.grokTitle} intro={copy.grokBody}>
        <ul className="grid gap-8 sm:grid-cols-3 sm:gap-10">
          {copy.grokPoints.map((point) => (
            <li key={point} className="max-w-[28ch] text-lg leading-relaxed text-ink/80">
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-[52ch] text-sm leading-relaxed text-ink/45">{copy.grokDisclaimer}</p>
      </Section>

      <Section id="faq" title={copy.faqTitle}>
        <FaqList items={copy.faq} />
      </Section>

      <section id="cta-final" className="py-16 sm:py-24 lg:py-32">
        <p className="mono-label">{copy.finalKicker}</p>
        <h2 className="mt-4 max-w-[18ch] text-3xl font-medium tracking-tight-brand text-balance sm:text-5xl">
          {copy.finalTitle}
        </h2>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-ink/75">{copy.finalBody}</p>
        <div className="mt-8 flex flex-col items-start gap-4">
          <Wa
            href={href("hero")}
            label={copy.primaryCta}
            buttonId="final_primary"
            location="final"
            className="btn btn-primary"
          />
          <Wa
            href={href("exploratory")}
            label={copy.exploratoryCta}
            buttonId="final_secondary"
            location="final_secondary"
            type="llamada_exploratoria"
            className="btn btn-secondary"
          />
        </div>
        <p className="mt-4 text-sm text-ink/60">{copy.exploratoryNote}</p>
        <ul className="mt-20 max-w-[65ch] space-y-3 text-sm leading-relaxed text-ink/45">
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

export function StartSection({
  copy,
  primaryHref,
  exploratoryHref,
  location = "como_empezar",
}: {
  copy: LandingCopy;
  primaryHref: string;
  exploratoryHref: string;
  location?: string;
}) {
  return (
    <Section id="como-empezar" title={copy.startTitle}>
      <ol className="grid list-none gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {copy.start.map((step, index) => (
          <li key={step.title} className="max-w-[28ch]">
            <span className="mono-label">{index + 1}</span>
            <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-ink/75">{step.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-14 max-w-[46ch]">
        <p className="text-lg leading-relaxed text-ink">{copy.startPrompt}</p>
        <p className="mt-2 text-base leading-relaxed text-ink/75">{copy.startCall}</p>
      </div>
      <div className="mt-8 flex flex-col items-start gap-4">
        <Wa
          href={primaryHref}
          label={copy.primaryCta}
          buttonId={location === "como_empezar" ? "start_primary" : `start_primary_${location}`}
          location={location}
          className="btn btn-primary"
        />
        <Wa
          href={exploratoryHref}
          label={copy.exploratoryCta}
          buttonId={location === "como_empezar" ? "start_exploratory" : `start_exploratory_${location}`}
          location={location}
          type="llamada_exploratoria"
          className="btn btn-secondary"
        />
      </div>
    </Section>
  );
}

export function FaqList({ items }: { items: LandingCopy["faq"] }) {
  return (
    <div className="grid gap-x-16 gap-y-10 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.question} className="max-w-[42ch]">
          <h3 className="text-lg font-medium leading-snug">{item.question}</h3>
          <p className="mt-3 text-base leading-relaxed text-ink/70">{item.answer}</p>
        </div>
      ))}
    </div>
  );
}
