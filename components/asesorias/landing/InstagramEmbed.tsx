"use client";

import { useState } from "react";

function embedSrc(permalink: string) {
  return `${permalink.replace(/\/$/, "")}/embed`;
}

/**
 * Hero reel. The 9:16 box is reserved immediately so the swap to the player
 * does not shift layout. Instagram's embed.js is never requested: the iframe
 * src is set only after a click, and the first paint is a CSS poster so the
 * hero heading stays the LCP element.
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
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[4px] border border-ink/10 bg-[#f5f5f5] text-ink">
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
            className="absolute inset-0 flex flex-col items-center justify-start gap-4 p-6 pt-8 text-center text-ink no-underline lg:justify-center lg:pt-6"
            onClick={(event) => {
              event.preventDefault();
              setActive(true);
            }}
          >
            <span className="mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="max-w-[18ch] text-sm font-medium leading-snug">{label}</span>
          </a>
        )}
      </div>
    </div>
  );
}
