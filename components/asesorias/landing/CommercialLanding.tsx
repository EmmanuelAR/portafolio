"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Accordion } from "@base-ui/react/accordion";
import { useLang, type Lang } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/asesorias";
import { captureUtm, headlineVariant, readUtm, trackAdvisory } from "@/lib/asesoriaAnalytics";
import {
  HEADLINE_A,
  HEADLINE_B,
  landingCopy,
  type LandingCopy,
  type MessageKey,
  type NicheId,
} from "@/lib/asesoriaLanding";
import { visitorWhatsapp } from "@/lib/marks";
import { titleMarkup } from "@/lib/titleMark";
import { BUSINESSES, DEMO_ORDER } from "@/lib/asesoriaDemo";
import { REDUCED } from "@/lib/gsap";
import Marked from "@/components/Marked";
import { useMarks } from "@/components/marker/MarksProvider";
import { BlurFade } from "@/components/ui/blur-fade";
import AboutSection from "./AboutSection";
import HeroVideo from "./HeroVideo";
import ChatDemo from "./ChatDemo";
import PackagesSection from "./PackagesSection";
import ProblemsSection from "./ProblemsSection";
import SectionTitle from "./SectionTitle";
import StartSection from "./StartSection";
import Footer from "@/components/Footer";
import FinalCtaSection from "./FinalCtaSection";
import Testimonials from "./Testimonials";

const CTA = "btn btn-primary w-full sm:w-auto";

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
  shellClassName = "py-16 sm:py-24 lg:py-28",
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

export default function CommercialLanding({ disclaimers }: { disclaimers: string[] }) {
  const { lang } = useLang();
  const copy = landingCopy(lang);
  const { marks } = useMarks();
  const [variant, setVariant] = useState<"a" | "b">("a");
  const [utmSource, setUtmSource] = useState("");

  useEffect(() => {
    captureUtm();
    const source = readUtm().utm_source ?? "";
    // The query string and the headline cookie are not available in the server HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the visit after hydration
    setVariant(headlineVariant());
    if (source) setUtmSource(source);
  }, []);

  const message = (key: MessageKey) => visitorWhatsapp({ lang, key, utmSource, marks });
  const href = (key: MessageKey) => whatsappUrl(message(key));

  return (
    <>
    <main id="contenido" className="overflow-x-clip">
      <Band id="hero" tone="paper" shellClassName="pb-16 pt-[4.75rem] sm:pb-24 sm:pt-32 lg:pb-28">
        <div className="grid items-start lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-x-16">
          <div className="contents lg:flex lg:flex-col">
            <p className="mono-label order-1 max-w-[36ch] lg:max-w-none">{copy.kicker}</p>
            <h1
              className="order-2 mt-5 max-w-[16ch] text-h1 font-semibold text-balance lg:max-w-none"
            >
              {/* The scroll motion only knows the first render's marker, so B arrives painted. */}
              <Marked
                key={variant}
                draw={variant === "a"}
                text={titleMarkup((variant === "b" ? HEADLINE_B : HEADLINE_A)[lang])}
              />
            </h1>
            <div className="order-3 mt-8 max-w-[42ch] lg:mt-6 lg:max-w-none">
              <p className="text-lg leading-relaxed text-ink-2">{copy.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-2">{copy.support}</p>
            </div>
            <div className="order-4 mt-8 max-w-sm lg:max-w-none">
              <Wa
                href={href("hero")}
                label={copy.primaryCta}
                buttonId="hero_primary"
                location="hero"
                className={CTA}
              />
            </div>
            <div className="order-5 mt-8 max-w-sm lg:mt-3 lg:max-w-none">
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
          <div className="order-6 mt-8 lg:order-none lg:mt-0">
            <HeroVideo label={copy.heroVideoLabel} title={copy.heroVideoTitle} />
          </div>
        </div>
      </Band>

      <Band id="problemas" tone="mist">
        <ProblemsSection lang={lang} message={message("hero")} />
      </Band>

      <Band id="demos" tone="paper" reveal>
        <SectionTitle>{copy.demosTitle}</SectionTitle>
        <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-ink-2">{copy.demosIntro}</p>
        <DemoPicker lang={lang} />
        <p id="grok" className="mt-10 max-w-[65ch] scroll-mt-28 text-base leading-relaxed text-ink-2">
          {copy.grokLine} <span className="text-sm">{copy.grokDisclaimer}</span>
        </p>
        <div className="mt-8">
          <Wa href={href("hero")} label={copy.discoverCta} buttonId="demo_discover" location="demos" className={CTA} />
        </div>
      </Band>

      <Testimonials
        title={lang === "es" ? "Lo que cuentan" : "What they say"}
        label={copy.heroVideoLabel}
      />

      <Band id="sobre-emmanuel" tone="mist" reveal>
        <AboutSection copy={copy} />
      </Band>

      <Band id="como-empezar" tone="paper" reveal>
        <StartSection copy={copy} />
      </Band>

      <Band id="paquetes" tone="mist">
        <PackagesSection copy={copy} lang={lang} callHref={href("exploratory")} />
      </Band>

      <Band id="faq" tone="paper" reveal>
        <div className="lg:grid lg:grid-cols-[minmax(14rem,22rem)_minmax(0,1fr)] lg:items-start lg:gap-x-16 xl:gap-x-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionTitle>{copy.faqTitle}</SectionTitle>
          </div>
          <div className="mt-10 lg:mt-0">
            <FaqList items={copy.faq} lang={lang} whatsappHref={href("hero")} />
          </div>
        </div>
      </Band>

      <FinalCtaSection
        copy={copy}
        callHref={href("exploratory")}
      />
      <StickyBar href={href("hero")} label={copy.primaryCta} />
    </main>
    <Footer
      tone="ink"
      notes={disclaimers}
      material
      whatsapp={{
        href: href("hero"),
        onClick: () =>
          trackAdvisory(
            "cta_click",
            { button_id: "final_footer_whatsapp", package: "", location: "final_footer", type: "whatsapp" },
            { contact: true }
          ),
      }}
    />
    </>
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
  const { replaceGroup } = useMarks();
  const root = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const programmaticScroll = useRef(false);
  const [active, setActive] = useState<NicheId>("clinicas");
  const [autoplay, setAutoplay] = useState(true);
  const [still, setStill] = useState(false);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia after hydration
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const fromUrl = readDemoParam();
    if (!fromUrl) return;
    // Deep links from /asesorias/clinicas land here with ?demo=.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the URL after hydration
    setActive(fromUrl);
    setAutoplay(false);
    document.getElementById("demos")?.scrollIntoView?.({ block: "start" });
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- jsdom / no IO
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        // Starts once a quarter is visible and stops when it leaves the screen.
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.25) setInView(true);
          else if (!entry.isIntersecting) setInView(false);
        }
      },
      { threshold: [0, 0.25] }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const markBusiness = (id: NicheId) => {
    const business = BUSINESSES[lang][id];
    replaceGroup({
      id: `business-${id}`,
      label: business.label,
      phrase: business.phrase,
      group: "business",
    });
  };

  /** `mark` only when the visitor picked the card. Autoplay and swiping just preview. */
  const select = (id: NicheId, opts: { track: boolean; fromUser: boolean; mark: boolean }) => {
    setActive(id);
    setProgress(0);
    setStill(false);
    if (opts.mark) markBusiness(id);
    if (opts.fromUser) setAutoplay(false);
    if (opts.track) {
      trackAdvisory(
        "cta_click",
        { button_id: `demo_page_${id}`, package: "", location: "demos", type: "link" },
        { contact: false }
      );
    }
  };
  const selectRef = useRef(select);
  const activeRef = useRef(active);
  useEffect(() => {
    selectRef.current = select;
    activeRef.current = active;
  });

  const onComplete = () => {
    if (!autoplay || reduced) return;
    const index = DEMO_ORDER.indexOf(active);
    const next = DEMO_ORDER[(index + 1) % DEMO_ORDER.length];
    select(next, { track: false, fromUser: false, mark: false });
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = copy.demos.length - 1;
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    const id = copy.demos[next].id;
    select(id, { track: true, fromUser: true, mark: true });
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const node = scrollerRef.current;
    const index = copy.demos.findIndex((demo) => demo.id === active);
    const card = tabRefs.current[index];
    if (!node || !card) return;
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    const delta = card.getBoundingClientRect().left - node.getBoundingClientRect().left;
    if (Math.abs(delta) < 2) return;
    const reduce = window.matchMedia(REDUCED).matches;
    programmaticScroll.current = true;
    node.scrollTo({ left: node.scrollLeft + delta, behavior: reduce ? "auto" : "smooth" });
    const timer = window.setTimeout(() => {
      programmaticScroll.current = false;
    }, reduce ? 0 : 480);
    return () => {
      window.clearTimeout(timer);
      programmaticScroll.current = false;
    };
  }, [active, copy.demos]);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;
    let timer = 0;
    const sync = () => {
      if (programmaticScroll.current) return;
      if (window.matchMedia("(min-width: 1024px)").matches) return;
      const origin = node.getBoundingClientRect().left;
      let best = 0;
      let bestDist = Number.POSITIVE_INFINITY;
      tabRefs.current.forEach((card, index) => {
        if (!card) return;
        const dist = Math.abs(card.getBoundingClientRect().left - origin);
        if (dist < bestDist) {
          bestDist = dist;
          best = index;
        }
      });
      const demo = copy.demos[best];
      if (!demo || demo.id === activeRef.current) return;
      selectRef.current(demo.id, { track: false, fromUser: true, mark: false });
    };
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(sync, 80);
    };
    node.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      node.removeEventListener("scroll", onScroll);
    };
  }, [copy.demos]);

  const problemLabel = lang === "en" ? "Problem" : "Problema";
  const solutionLabel = lang === "en" ? "Solution" : "Solución";
  const panelId = `demo-panel-${active}`;
  const activeIndex = Math.max(
    0,
    copy.demos.findIndex((demo) => demo.id === active)
  );

  return (
    <div
      ref={root}
      className="mt-10 grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] lg:gap-12 xl:gap-16"
    >
      <div className="min-w-0">
        <div
          ref={scrollerRef}
          role="tablist"
          aria-label={lang === "es" ? "Ejemplos" : "Examples"}
          className="flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:snap-none lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
        {copy.demos.map((demo, index) => {
          const selected = active === demo.id;
          const tabId = `demo-tab-${demo.id}`;
          return (
            <button
              key={demo.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={tabId}
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              className={`relative min-h-11 w-full max-w-full shrink-0 basis-full snap-start overflow-hidden rounded-control border p-5 text-left transition-colors focus-visible:outline-offset-[-3px] lg:w-auto lg:max-w-none lg:basis-auto lg:snap-align-none ${
                selected
                  ? "border-ink bg-mist"
                  : "border-line hover:border-ink"
              }`}
              onClick={() => select(demo.id, { track: true, fromUser: true, mark: true })}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className="mono-label block">{copy.illustrative}</span>
              <span className="mt-3 block text-h3 font-semibold sm:mt-4">{demo.name}</span>
              <span className="mt-3 block text-sm leading-relaxed text-ink-2 sm:mt-4 sm:text-base">
                <span className="font-medium">{problemLabel}. </span>
                {demo.problem}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-2 sm:mt-3 sm:text-base">
                <span className="font-medium">{solutionLabel}. </span>
                {demo.solution}
              </span>
              {selected ? (
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-ink transition-[transform] duration-150 ease-linear"
                  style={{ transform: `scaleX(${Math.max(0.02, progress)})` }}
                />
              ) : null}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-center gap-3 lg:hidden">
        <div className="flex items-center gap-1.5" aria-hidden>
          {copy.demos.map((demo) => (
            <span
              key={demo.id}
              className={`block size-1.5 rounded-full ${active === demo.id ? "bg-ink" : "bg-ink-3"}`}
            />
          ))}
        </div>
        <p className="text-sm tabular-nums text-ink-2">
          {activeIndex + 1} / {copy.demos.length}
        </p>
      </div>
      </div>

      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={`demo-tab-${active}`}
        className="mx-auto w-full max-w-[300px] lg:mx-0 lg:justify-self-end"
      >
        <ChatDemo
          lang={lang}
          id={active}
          inView={inView}
          replayKey={replayKey}
          still={still}
          autoplay={autoplay}
          onToggleAutoplay={() => {
            setStill(autoplay);
            setAutoplay(!autoplay);
          }}
          onReplay={() => {
            setProgress(0);
            setStill(false);
            setReplayKey((value) => value + 1);
          }}
          onProgress={setProgress}
          onComplete={onComplete}
        />
      </div>
    </div>
  );
}

function StickyBar({ href, label }: { href: string; label: string }) {
  const { count } = useMarks();
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    // Both blocks have their own WhatsApp button, so the bar steps aside.
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRect.height > 0) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setCovered(visible.size > 0);
    });
    for (const id of ["tu-mensaje", "cta-final"]) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  if (count === 0 || covered) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
      <Wa href={href} label={label} buttonId="sticky_primary" location="sticky" className={CTA} />
    </div>
  );
}

const FAQ_WHATSAPP: Record<Lang, string> = {
  es: "¿Tenés otra pregunta? Escribinos por WhatsApp →",
  en: "Have another question? Message us on WhatsApp →",
};

export function FaqList({
  items,
  lang,
  whatsappHref,
}: {
  items: LandingCopy["faq"];
  lang: Lang;
  whatsappHref: string;
}) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia after hydration
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  return (
    <div className="faq-list">
      <Accordion.Root className="faq-accordion" keepMounted>
        {items.map((item, index) => (
          <Accordion.Item key={item.question} value={item.question} className="faq-item">
            <BlurFade delay={index * 0.06} direction="up" reduced={reduced} inView className="w-full">
              <Accordion.Header className="faq-header">
                <Accordion.Trigger className="faq-trigger">
                  <span className="faq-trigger-label">{item.question}</span>
                  <PlusIcon className="faq-icon" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel className="faq-panel">
                <p className="faq-answer">{item.answer}</p>
              </Accordion.Panel>
            </BlurFade>
          </Accordion.Item>
        ))}
      </Accordion.Root>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="faq-whatsapp mt-8 inline-flex min-h-11 items-center text-sm text-ink-2 underline underline-offset-4 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        onClick={() =>
          trackAdvisory(
            "cta_click",
            { button_id: "faq_whatsapp", package: "", location: "faq", type: "whatsapp" },
            { contact: true }
          )
        }
      >
        {FAQ_WHATSAPP[lang]}
      </a>
    </div>
  );
}

function PlusIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M1.5 8h13M8 14.5v-13" />
    </svg>
  );
}
