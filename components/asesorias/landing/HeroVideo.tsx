import { HERO_VIDEO_URL } from "@/lib/asesoriaLanding";
import EmmanuelPhoto from "./EmmanuelPhoto";
import InstagramEmbed from "./InstagramEmbed";

/** Hero media. An Instagram URL replaces the photo; an empty URL keeps the photo. */
export default function HeroVideo({
  url = HERO_VIDEO_URL,
  label,
}: {
  url?: string;
  label: string;
}) {
  if (!url) {
    return (
      <div className="mt-8 max-w-sm">
        <EmmanuelPhoto priority sizes="(min-width: 640px) 384px, 100vw" />
      </div>
    );
  }

  return (
    <div className="mt-8">
      <InstagramEmbed permalink={url} label={label} />
    </div>
  );
}
