"use client";

import { useEffect } from "react";
import Script from "next/script";

const EMBED_JS = "https://www.instagram.com/embed.js";

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

function processEmbeds() {
  window.instgrm?.Embeds.process();
}

/**
 * Official Instagram reel card. The blockquote is in the first paint and
 * embed.js upgrades it once the page is interactive — no poster and no click.
 * The min-height reserves the card so the hero does not jump while it loads.
 */
export default function InstagramEmbed({
  permalink,
  label,
  title,
  className = "w-full max-w-[400px]",
}: {
  permalink: string;
  label: string;
  title: string;
  className?: string;
}) {
  useEffect(() => {
    processEmbeds();
  }, [permalink]);

  return (
    <div className={`${className} min-h-[630px] sm:min-h-[710px]`}>
      <blockquote
        className="instagram-media w-full"
        data-instgrm-permalink={permalink}
        data-instgrm-version="14"
        title={title}
        style={{ margin: 0, maxWidth: 400, minWidth: 0, width: "100%" }}
      >
        <a href={permalink} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      </blockquote>
      <Script src={EMBED_JS} strategy="afterInteractive" onReady={processEmbeds} />
    </div>
  );
}
