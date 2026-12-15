import { HERO_VIDEO_URL } from "@/lib/asesoriaLanding";
import InstagramEmbed from "./InstagramEmbed";

/** The hero reel. An empty URL renders nothing: no photo and no placeholder box. */
export default function HeroVideo({
  url = HERO_VIDEO_URL,
  label,
  title,
}: {
  url?: string;
  label: string;
  title: string;
}) {
  if (!url) return null;
  return (
    <InstagramEmbed
      permalink={url}
      label={label}
      title={title}
      className="w-full max-w-[380px] lg:max-w-none"
    />
  );
}
