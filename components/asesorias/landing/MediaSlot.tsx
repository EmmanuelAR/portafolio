import { DEMO_MEDIA_SRC } from "@/lib/asesoriaLanding";

export { DEMO_MEDIA_SRC };

/** Marked placeholder until a real recording or screenshot sequence replaces the constant. */
export default function MediaSlot({
  src,
  label,
  kind,
}: {
  src: string;
  label: string;
  kind: "video" | "sequence";
}) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={label}
        className="flex min-h-36 w-full flex-col justify-end rounded-[4px] border border-dashed border-ink/20 bg-ink/[0.03] p-4"
      >
        <p className="mono-label">Placeholder</p>
        <p className="mt-2 max-w-[36ch] text-sm leading-snug text-ink/70">{label}</p>
      </div>
    );
  }

  if (kind === "video") {
    return <video src={src} controls className="aspect-video w-full rounded-[4px] bg-ink" />;
  }

  return (
    // The sequence constant is a single image path, swapped in one place.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={label} className="aspect-video w-full rounded-[4px] object-cover" />
  );
}
