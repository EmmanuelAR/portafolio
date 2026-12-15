"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const EMBED_SRC = "https://www.instagram.com/embed.js";

declare global {
  interface Window {
    instgrm?: { Embeds?: { process?: () => void } };
  }
}

/** Same Instagram embed the demos reel uses. embed.js upgrades the blockquote after it scrolls into view. */
export default function InstagramEmbed({
  permalink,
  label,
  poster,
}: {
  permalink: string;
  label: string;
  poster?: { src: string; alt: string; width: number; height: number };
}) {
  const slotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot || typeof IntersectionObserver === "undefined") return;

    let cancelled = false;
    const process = () => {
      if (cancelled) return;
      window.instgrm?.Embeds?.process?.();
    };
    const load = () => {
      const existing = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SRC}"]`);
      if (existing) {
        if (window.instgrm?.Embeds?.process) process();
        else existing.addEventListener("load", process, { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = EMBED_SRC;
      script.async = true;
      script.addEventListener("load", process, { once: true });
      document.body.appendChild(script);
    };
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      load();
    });
    observer.observe(slot);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [permalink]);

  return (
    <div ref={slotRef} className="@container mx-auto w-full max-w-[540px]">
      <div className={poster ? "flex min-h-[calc(100cqw*16/9)] w-full items-center justify-center" : undefined}>
        <blockquote
          className="instagram-media w-full not-italic"
          data-instgrm-permalink={permalink}
          data-instgrm-version="14"
        >
          <a
            href={permalink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="relative block overflow-hidden rounded-[4px] bg-ink/[0.04] no-underline"
          >
            {poster ? (
              <Image
                src={poster.src}
                alt={poster.alt}
                width={poster.width}
                height={poster.height}
                sizes="(min-width: 540px) 540px, 100vw"
                className="aspect-[9/16] h-auto w-full object-cover"
              />
            ) : (
              <span className="flex aspect-[9/16] items-end p-4 text-sm text-ink">{label}</span>
            )}
            {poster ? (
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-paper/90 text-ink">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
            ) : null}
          </a>
        </blockquote>
      </div>
    </div>
  );
}
