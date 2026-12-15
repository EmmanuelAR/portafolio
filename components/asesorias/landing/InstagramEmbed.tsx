"use client";

import { useState } from "react";
import Image from "next/image";
import { HERO_VIDEO_POSTER } from "@/lib/asesoriaLanding";

function embedSrc(permalink: string) {
  return `${permalink.replace(/\/$/, "")}/embed`;
}

/**
 * Hero reel. The 9:16 box is reserved immediately so the swap to the player
 * does not shift layout. Instagram's embed.js is never requested: the iframe
 * src is set only after a click, and the first paint is the still poster so
 * the box is never an empty gray placeholder.
 */
export default function InstagramEmbed({
  permalink,
  label,
  title,
  className = "mx-auto w-full max-w-[380px]",
}: {
  permalink: string;
  label: string;
  title: string;
  className?: string;
}) {
  const [active, setActive] = useState(false);

  return (
    <div className={className}>
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[4px] border border-ink/10 bg-[#0a0a0a] text-ink">
        {active ? (
          <iframe
            src={embedSrc(permalink)}
            title={title}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <a
            href={permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center no-underline"
            onClick={(event) => {
              event.preventDefault();
              setActive(true);
            }}
          >
            <Image
              src={HERO_VIDEO_POSTER.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 380px, 100vw"
              className="object-cover"
            />
            <span className="relative z-10 flex flex-col items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0a0a0a]">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="rounded-[4px] bg-[#0a0a0a] px-3 py-1.5 text-sm font-medium leading-snug text-white">
                {label}
              </span>
            </span>
          </a>
        )}
      </div>
    </div>
  );
}
