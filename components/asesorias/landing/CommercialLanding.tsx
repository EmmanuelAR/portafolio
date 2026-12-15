"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useLang, type Lang } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/asesorias";
import { captureUtm, headlineVariant, readUtm, trackAdvisory } from "@/lib/asesoriaAnalytics";
import {
  HEADLINE_A,
  HEADLINE_B,
  landingCopy,
  whatsappMessage,
  type LandingCopy,
  type MessageKey,
  type NicheId,
} from "@/lib/asesoriaLanding";
import { visitorWhatsapp } from "@/lib/marks";
import { titleMarkup } from "@/lib/titleMark";
import { BUSINESSES } from "@/lib/asesoriaDemo";
import Marked from "@/components/Marked";
import { Markable } from "@/components/marker/Markable";
import { useMarks } from "@/components/marker/MarksProvider";
import EmmanuelPhoto from "./EmmanuelPhoto";
import HeroVideo from "./HeroVideo";
import ChatDemo from "./ChatDemo";
import Testimonials from "./Testimonials";

const CTA = "btn btn-cta w-full sm:w-auto";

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

function Band({
  id,
  tone,
  children,
  shellClassName = "py-20 sm:py-32 lg:py-40",
  reveal = false,
}: {
  id: string;
  tone: "paper" | "mist" | "ink";
  children: ReactNode;
  shellClassName?: string;
  reveal?: boolean;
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

  const toneClass = tone === "ink" ? "band-ink" : tone === "mist" ? "band-mist" : "band-paper";
  return (
    <section ref={ref} id={id} className={toneClass}>
      <div className={`shell ${shellClassName}`} data-reveal={reveal ? "" : undefined}>
        {children}
      </div>
    </section>
  );
}

function SectionTitle({ children, className = "" }: { children: string; className?: string }) {
  return (
    <h2 className={`max-w-[16ch] text-3xl font-semibold tracking-tight-brand text-balance sm:text-5xl ${className}`}>
      <Marked text={titleMarkup(children)} />
    </h2>
  );
}

export default function CommercialLanding({ disclaimers }: { disclaimers: string[] }) {
  const { lang } = useLang();
  const copy = landingCopy(lang);
  const { marks } = useMarks();
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [utmSource, setUtmSource] = useState("");

  useEffect(() => {
    captureUtm();
    const source = readUtm().utm_source ?? "";
    const variant = headlineVariant();
    if (variant === "b" && headlineRef.current) headlineRef.current.textContent = HEADLINE_B[lang];
    // The visit's query string is not available while rendering the server HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the URL after hydration
    if (source) setUtmSource(source);
  }, [lang]);

  const href = (key: MessageKey) =>
    whatsappUrl(visitorWhatsapp({ lang, key, utmSource, marks }));

  return (
    <main className="overflow-x-clip">
      <Band id="hero" tone="paper" shellClassName="pb-20 pt-[4.75rem] sm:pb-32 sm:pt-32 lg:pb-40">
        <div className="grid items-start lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-x-16">
          <div className="contents lg:flex lg:flex-col">
            <p className="mono-label order-1 max-w-[36ch] lg:order-1 lg:max-w-none">{copy.kicker}</p>
            <h1
              ref={headlineRef}
              className="order-2 mt-5 max-w-[16ch] text-[2rem] font-semibold leading-[1.12] tracking-brand text-balance sm:text-6xl lg:order-2 lg:max-w-none"
            >
              {HEADLINE_A[lang]}
            </h1>
            <div className="order-3 mt-8 max-w-sm lg:order-4 lg:max-w-none">
              <Wa
                href={href("hero")}
                label={copy.primaryCta}
                buttonId="hero_primary"
                location="hero"
                className={CTA}
              />
            </div>
            <div className="order-5 mt-8 max-w-[42ch] lg:order-3 lg:mt-6 lg:max-w-none">
              <p className="text-lg leading-relaxed text-secondary">{copy.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-quiet">{copy.support}</p>
            </div>
            <div className="order-6 mt-8 max-w-sm lg:order-5 lg:mt-3 lg:max-w-none">
              <a
                href="#sesion"
                className="btn btn-secondary w-full sm:w-auto"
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
          <div className="order-4 mt-8 lg:order-none lg:mt-0">
            <HeroVideo label={copy.heroVideoLabel} title={copy.heroVideoTitle} />
          </div>
        </div>
      </Band>

      <Band id="problemas" tone="mist" reveal>
        <SectionTitle>{copy.problemsTitle}</SectionTitle>
        <ol className="mt-10 grid list-none gap-10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {copy.problems.map((item, index) => (
            <li key={item.text} className="max-w-[32ch]">
              <span className="mono-label">{index + 1}</span>
              <Markable
                id={`problem-${index}`}
                label={item.message}
                group="problem"
                className="mt-1 block w-full items-start text-lg leading-relaxed text-secondary"
              >
                {item.text}
              </Markable>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-[42ch] text-lg leading-relaxed text-ink">{copy.problemsClose}</p>
      </Band>

      <Band id="demos" tone="paper" reveal>
        <SectionTitle>{copy.demosTitle}</SectionTitle>
        <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-secondary">{copy.demosIntro}</p>
        <DemoPicker lang={lang} />
        <div className="mt-12">
          <Wa href={href("hero")} label={copy.discoverCta} buttonId="demo_discover" location="demos" className={CTA} />
        </div>
      </Band>

      <Testimonials
        title={lang === "es" ? "Lo que cuentan" : "What they say"}
        label={copy.heroVideoLabel}
      />

      <Band id="sobre-emmanuel" tone="mist" reveal>
        <SectionTitle>{copy.aboutTitle}</SectionTitle>
        <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-secondary">{copy.aboutLead}</p>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(14rem,20rem)_minmax(0,1fr)] lg:gap-16">
          <div className="mx-auto w-full max-w-xs lg:mx-0 lg:max-w-none">
            <EmmanuelPhoto sizes="(min-width: 1024px) 320px, 280px" />
          </div>
          <div className="min-w-0">
            <p className="max-w-[46ch] text-lg leading-relaxed text-secondary">{copy.bio}</p>
            <blockquote className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink">“{copy.quote}”</blockquote>
          </div>
        </div>
        <h3 className="mt-12 text-lg font-medium">{copy.projectsTitle}</h3>
        <ul className="mt-4 space-y-2">
          {copy.projects.map((project) => (
            <li key={project.name} className="max-w-[52ch]">
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 min-w-11 items-center font-medium no-underline"
                >
                  {project.name}
                </a>
              ) : (
                <p className="py-2.5 font-medium leading-6">{project.name}</p>
              )}
              <p className="-mt-1 font-normal leading-relaxed text-secondary">{project.line}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="paquetes" tone="paper" reveal>
        <SectionTitle>{copy.packagesTitle}</SectionTitle>
        <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-secondary">{copy.packagesNote}</p>
        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {copy.packages.map((pack) => {
            const featured = "recommended" in pack && pack.recommended;
            return (
              <article key={pack.id} className={`pkg-card flex h-full flex-col${featured ? " is-featured" : ""}`}>
                {featured ? <p className="pkg-badge">{copy.recommended}</p> : null}
                <h3 className="text-xl font-medium tracking-tight-brand">{pack.name}</h3>
                <p className="mt-3 text-base leading-relaxed text-secondary">
                  <span className="font-medium">{copy.forWhomLabel}: </span>
                  {pack.forWhom}
                </p>
                <div className="mt-auto pt-8">
                  <Wa
                    href={whatsappUrl(whatsappMessage(lang, pack.message))}
                    label={pack.cta}
                    buttonId={`pkg_${pack.id}`}
                    packageId={pack.id}
                    location={`pkg_${pack.id}`}
                    className={CTA}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </Band>

      <Band id="sesion" tone="mist" reveal>
        <div className="lg:grid lg:grid-cols-[minmax(14rem,22rem)_minmax(0,1fr)] lg:items-start lg:gap-x-16 xl:gap-x-24">
          <div>
            <SectionTitle>{copy.sessionTitle}</SectionTitle>
            <p className="mt-5 max-w-[32ch] text-lg leading-relaxed text-secondary">{copy.sessionIntro}</p>
          </div>
          <div className="mt-10 lg:mt-0">
            <div className="grid gap-12 sm:grid-cols-2 sm:gap-10">
              <div>
                <h3 className="text-lg font-medium">{copy.includesHeading}</h3>
                <ul className="mt-4 max-w-[42ch] space-y-3 text-base leading-relaxed text-secondary">
                  {copy.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium">{copy.excludesHeading}</h3>
                <ul className="mt-4 max-w-[42ch] space-y-3 text-base leading-relaxed text-secondary">
                  {copy.excludes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-8 max-w-[52ch] text-sm leading-relaxed text-quiet">{copy.sessionNote}</p>
            <div className="mt-8">
              <Wa
                href={href("session")}
                label={copy.primaryCta}
                buttonId="session_primary"
                packageId="session"
                location="sesion"
                className={CTA}
              />
            </div>
          </div>
        </div>
      </Band>

      <StartSection copy={copy} exploratoryHref={href("exploratory")} />

      <Band id="grok" tone="mist" reveal>
        <SectionTitle>{copy.grokTitle}</SectionTitle>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-secondary">{copy.grokBody}</p>
        <ul className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-10">
          {copy.grokPoints.map((point) => (
            <li key={point} className="max-w-[28ch] text-lg leading-relaxed text-secondary">
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-[52ch] text-sm leading-relaxed text-quiet">{copy.grokDisclaimer}</p>
      </Band>

      <Band id="faq" tone="paper" reveal>
        <div className="lg:grid lg:grid-cols-[minmax(14rem,22rem)_minmax(0,1fr)] lg:items-start lg:gap-x-16 xl:gap-x-24">
          <SectionTitle>{copy.faqTitle}</SectionTitle>
          <div className="mt-10 lg:mt-0">
            <FaqList items={copy.faq} />
          </div>
        </div>
      </Band>

      <Band id="cta-final" tone="ink" reveal>
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-x-16">
          <div>
            <p className="mono-label">{copy.finalKicker}</p>
            <SectionTitle className="mt-4">{copy.finalTitle}</SectionTitle>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed">{copy.finalBody}</p>
          </div>
          <div className="mt-8 lg:mt-0">
            <Wa href={href("hero")} label={copy.primaryCta} buttonId="final_primary" location="final" className={CTA} />
          </div>
        </div>
        <ul className="mt-16 max-w-[65ch] space-y-3 text-sm leading-relaxed text-quiet">
          {disclaimers.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <Link
          href="/material"
          rel="nofollow"
          className="mt-4 inline-flex min-h-11 min-w-11 items-center text-sm text-quiet underline underline-offset-4"
        >
          Material
        </Link>
      </Band>
      <StickyBar href={href("hero")} label={copy.primaryCta} />
    </main>
  );
}

function readDemoParam(): NicheId | null {
  if (typeof window === "undefined") return null;
  const value = new URLSearchParams(window.location.search).get("demo");
  if (value === "clinicas" || value === "tiendas" || value === "servicios") return value;
  return null;
}

function DemoPicker({ lang }: { lang: Lang }) {
  const copy = landingCopy(lang);
  const { has, replaceGroup } = useMarks();
  const [active, setActive] = useState<NicheId>(() => readDemoParam() ?? "clinicas");
  const chat = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromUrl = readDemoParam();
    if (!fromUrl) return;
    // Deep links from /asesorias/clinicas land here with ?demo=.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the URL after hydration
    setActive(fromUrl);
    document.getElementById("demos")?.scrollIntoView?.({ block: "start" });
  }, []);

  const select = (id: NicheId, track: boolean) => {
    const business = BUSINESSES[lang][id];
    setActive(id);
    replaceGroup({
      id: `business-${id}`,
      label: business.label,
      phrase: business.phrase,
      group: "business",
    });
    if (track) {
      trackAdvisory(
        "cta_click",
        { button_id: `demo_page_${id}`, package: "", location: "demos", type: "link" },
        { contact: false }
      );
    }
    chat.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
  };

  return (
    <div className="mt-10">
      <div
        role="group"
        aria-label={lang === "es" ? "Ejemplos" : "Examples"}
        className="grid gap-4 lg:grid-cols-3 lg:gap-8"
      >
        {copy.demos.map((demo) => {
          const markId = `business-${demo.id}`;
          const selected = active === demo.id;
          return (
            <button
              key={demo.id}
              type="button"
              aria-pressed={has(markId)}
              aria-current={selected ? "true" : undefined}
              className={`markable min-h-11 rounded-[4px] border p-5 text-left transition-colors ${
                selected ? "border-ink" : "border-ink/15 hover:border-ink"
              }`}
              onClick={() => select(demo.id, true)}
            >
              <p className="mono-label">{copy.illustrative}</p>
              <h3 className="mt-4 text-xl font-medium tracking-tight-brand">{demo.name}</h3>
              <p className="mt-4 text-base leading-relaxed text-secondary">
                <span className="font-medium">{lang === "en" ? "Problem" : "Problema"}. </span>
                {demo.problem}
              </p>
              <p className="mt-3 text-base leading-relaxed text-secondary">
                <span className="font-medium">{lang === "en" ? "Solution" : "Solución"}. </span>
                {demo.solution}
              </p>
            </button>
          );
        })}
      </div>
      <div ref={chat} className="mt-10 max-w-md sm:mt-14">
        <p className="mono-label">{copy.illustrative}</p>
        <ChatDemo lang={lang} id={active} />
      </div>
    </div>
  );
}

function StickyBar({ href, label }: { href: string; label: string }) {
  const { count } = useMarks();
  if (count === 0) return null;
  return (
    <>
      <div className="h-24 sm:hidden" aria-hidden />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-paper p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
        <Wa href={href} label={label} buttonId="sticky_primary" location="sticky" className={CTA} />
      </div>
    </>
  );
}

export function StartSection({
  copy,
  exploratoryHref,
  location = "como_empezar",
  tone = "paper",
}: {
  copy: LandingCopy;
  exploratoryHref: string;
  location?: string;
  tone?: "paper" | "mist";
}) {
  return (
    <Band id="como-empezar" tone={tone} reveal>
      <div className="lg:grid lg:grid-cols-[minmax(14rem,22rem)_minmax(0,1fr)] lg:items-start lg:gap-x-16 xl:gap-x-24">
        <SectionTitle>{copy.startTitle}</SectionTitle>
        <div className="mt-10 lg:mt-0">
          <ol className="steps grid list-none gap-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-8">
            {copy.start.map((step, index) => (
              <li key={step.title} className="min-w-0">
                <span aria-hidden className="relative z-10 inline-block pr-3 text-4xl font-medium tabular-nums leading-none sm:text-5xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-medium">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-secondary">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 max-w-[46ch]">
            <p className="text-lg leading-relaxed">{copy.startPrompt}</p>
            <p className="mt-2 text-base leading-relaxed text-secondary">{copy.startCall}</p>
          </div>
          <div className="mt-8">
            <Wa
              href={exploratoryHref}
              label={copy.exploratoryCta}
              buttonId={location === "como_empezar" ? "start_exploratory" : `start_exploratory_${location}`}
              location={location}
              type="llamada_exploratoria"
              className={CTA}
            />
            <p className="mt-4 text-sm leading-relaxed text-quiet">{copy.exploratoryNote}</p>
          </div>
        </div>
      </div>
    </Band>
  );
}

export function FaqList({ items }: { items: LandingCopy["faq"] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="grid gap-x-16 gap-y-10 sm:grid-cols-2">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.question} className="max-w-[42ch]">
            <h3 className="text-lg font-medium leading-snug">
              <button
                type="button"
                className="flex min-h-11 w-full items-center text-left"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : index)}
              >
                {item.question}
              </button>
            </h3>
            <div className={expanded ? "faq-panel is-open" : "faq-panel"}>
              <p className="mt-3 text-base leading-relaxed text-secondary">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
