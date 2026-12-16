"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { REDUCED } from "@/lib/gsap";
import { titleMarkup } from "@/lib/titleMark";
import type { LandingCopy } from "@/lib/asesoriaLanding";
import Marked from "@/components/Marked";
import EmmanuelPhoto from "./EmmanuelPhoto";

type Project = LandingCopy["projects"][number];

export default function AboutSection({ copy }: { copy: LandingCopy }) {
  return (
    <>
      <h2 className="max-w-[16ch] text-3xl font-semibold leading-[1.18] tracking-tight-brand text-balance sm:text-5xl sm:leading-[1.14]">
        <Marked text={titleMarkup(copy.aboutTitle)} />
      </h2>
      <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-secondary">{copy.aboutLead}</p>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(14rem,20rem)_minmax(0,1fr)] lg:gap-16">
        <div className="mx-auto w-full max-w-xs lg:mx-0 lg:max-w-none">
          <EmmanuelPhoto sizes="(min-width: 1024px) 320px, 280px" chip={copy.photoChip} />
        </div>
        <div className="min-w-0">
          <p className="max-w-[46ch] text-lg leading-relaxed text-secondary">{copy.bio}</p>
          <QuoteGenerate text={copy.quote} />
        </div>
      </div>

      <h3 className="mt-12 text-lg font-medium">{copy.projectsTitle}</h3>
      <ProjectRows projects={copy.projects} />
    </>
  );
}

function QuoteGenerate({ text }: { text: string }) {
  const root = useRef<HTMLQuoteElement>(null);
  const words = text.trim().split(/\s+/);
  const [shown, setShown] = useState(0);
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
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reduced path shows full quote
      setShown(words.length);
      return;
    }

    const node = root.current;
    let timer = 0;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      let step = 0;
      setShown(0);
      timer = window.setInterval(() => {
        step += 1;
        setShown(step);
        if (step >= words.length) window.clearInterval(timer);
      }, 55);
    };

    if (!node || typeof IntersectionObserver === "undefined") {
      start();
      return () => window.clearInterval(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        start();
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [reduced, words.length]);

  return (
    <blockquote
      ref={root}
      className="about-quote relative mt-8 max-w-[36ch] text-2xl font-medium leading-snug tracking-tight-brand text-ink sm:text-3xl sm:leading-snug"
    >
      <span className="about-quote-mark" aria-hidden>
        “
      </span>
      <span>
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className={`about-quote-word${index < shown ? " is-in" : ""}`}
          >
            {word}
            {index < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
      <span className="about-quote-mark about-quote-mark-end" aria-hidden>
        ”
      </span>
    </blockquote>
  );
}

function ProjectRows({ projects }: { projects: readonly Project[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [preview, setPreview] = useState<{
    project: Project;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia after hydration
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reduced shows rows immediately
      setInView(true);
      return;
    }
    const node = list.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setInView(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  const canPreview = () =>
    !reduced &&
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;

  const showPreview = (project: Project, clientX: number, clientY: number) => {
    if (!canPreview()) return;
    setPreview({ project, x: clientX, y: clientY });
  };

  const movePreview = (clientX: number, clientY: number) => {
    setPreview((current) => (current ? { ...current, x: clientX, y: clientY } : null));
  };

  const hidePreview = () => setPreview(null);

  return (
    <>
      <ul ref={list} className="about-projects mt-4 border-t border-[var(--asesoria-line)]">
        {projects.map((project, index) => (
          <li
            key={project.name}
            className={`about-project border-b border-[var(--asesoria-line)]${inView ? " is-in" : ""}`}
            style={{ transitionDelay: reduced ? "0ms" : `${index * 90}ms` }}
          >
            <ProjectRow
              project={project}
              onEnter={(x, y) => showPreview(project, x, y)}
              onMove={movePreview}
              onLeave={hidePreview}
            />
          </li>
        ))}
      </ul>
      {preview ? (
        <div
          className="about-project-preview pointer-events-none fixed z-40 hidden w-52 overflow-hidden rounded-[4px] border border-[var(--asesoria-line)] bg-[var(--asesoria-paper)] shadow-[0_12px_40px_rgba(0,0,0,0.12)] lg:block"
          style={{
            left: Math.min(preview.x + 18, typeof window !== "undefined" ? window.innerWidth - 230 : preview.x),
            top: Math.min(preview.y + 18, typeof window !== "undefined" ? window.innerHeight - 180 : preview.y),
          }}
          aria-hidden
        >
          <div className="relative flex aspect-[16/10] items-center justify-center bg-[var(--asesoria-mist)]">
            <Image
              src={preview.project.logo}
              alt=""
              width={120}
              height={48}
              className="max-h-12 w-auto object-contain"
            />
          </div>
          <div className="px-3 py-2">
            <p className="text-sm font-medium">{preview.project.name}</p>
            <p className="mt-0.5 text-xs leading-snug text-secondary">{preview.project.line}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}

function ProjectRow({
  project,
  onEnter,
  onMove,
  onLeave,
}: {
  project: Project;
  onEnter: (x: number, y: number) => void;
  onMove: (x: number, y: number) => void;
  onLeave: () => void;
}) {
  const content = (
    <>
      <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-[var(--asesoria-line)] bg-[var(--asesoria-paper)]">
        <Image src={project.logo} alt="" width={28} height={28} className="size-6 object-contain" />
      </span>
      <span className="min-w-0 flex-1 truncate font-medium">{project.name}</span>
      <span className="hidden shrink-0 text-sm text-secondary sm:inline">{project.role}</span>
      {project.href ? (
        <span className="about-project-arrow shrink-0 text-base text-ink" aria-hidden>
          →
        </span>
      ) : (
        <span className="w-4 shrink-0" aria-hidden />
      )}
    </>
  );

  const className =
    "about-project-row flex min-h-11 w-full items-center gap-3 px-2 py-3 text-left no-underline transition-colors sm:gap-4 sm:px-3";

  const handlers = {
    onPointerEnter: (event: { clientX: number; clientY: number }) => onEnter(event.clientX, event.clientY),
    onPointerMove: (event: { clientX: number; clientY: number }) => onMove(event.clientX, event.clientY),
    onPointerLeave: onLeave,
  };

  if (project.href) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.name}
        className={className}
        {...handlers}
        onFocus={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          onEnter(rect.right, rect.top + rect.height / 2);
        }}
        onBlur={onLeave}
        onKeyDown={(event: KeyboardEvent<HTMLAnchorElement>) => {
          if (event.key === "Escape") onLeave();
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <div className={className} {...handlers} role="group" aria-label={project.name}>
      {content}
    </div>
  );
}
