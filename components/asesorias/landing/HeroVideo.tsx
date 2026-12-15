import { HERO_VIDEO_POSTER, HERO_VIDEO_URL } from "@/lib/asesoriaLanding";
import InstagramEmbed from "./InstagramEmbed";

/** The hero reel. An empty URL renders nothing: no photo and no placeholder box. */
export default function HeroVideo({
  url = HERO_VIDEO_URL,
  label,
}: {
  url?: string;
  label: string;
}) {
  if (!url) return null;
  return (
    <InstagramEmbed
      permalink={url}
      label={label}
      poster={HERO_VIDEO_POSTER}
      className="w-full max-w-[380px] lg:max-w-none"
    />
  );
}
