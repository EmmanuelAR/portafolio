"use client";

import type { Lang } from "@/lib/i18n";
import InstagramEmbed from "./InstagramEmbed";

const INSTAGRAM_POST = "https://www.instagram.com/p/Df3oZighBw8/";
const REEL_POSTER = "/asesorias/reel-df3oZighBw8.jpg";
const REEL_ALT = "Miniatura del reel: Emmanuel dice «Vos no tenés un negocio. Tenés un trabajo.»";

export default function InstagramReel({ lang }: { lang: Lang }) {
  const reelLabel = lang === "en" ? "Watch the reel on Instagram" : "Ver el reel en Instagram";

  return (
    <div className="mt-8">
      <InstagramEmbed
        permalink={INSTAGRAM_POST}
        label={reelLabel}
        poster={{ src: REEL_POSTER, alt: REEL_ALT, width: 720, height: 1280 }}
      />
      <a
        href={INSTAGRAM_POST}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm text-ink/55 underline underline-offset-4"
      >
        @ear.dev
      </a>
    </div>
  );
}
