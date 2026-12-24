import Image from "next/image";
import { EMMANUEL_PHOTO } from "@/lib/asesoriaLanding";

export default function EmmanuelPhoto({ sizes, caption }: { sizes: string; caption: string }) {
  return (
    <figure>
      <Image
        src={EMMANUEL_PHOTO.src}
        alt={EMMANUEL_PHOTO.alt}
        width={EMMANUEL_PHOTO.width}
        height={EMMANUEL_PHOTO.height}
        sizes={sizes}
        className="aspect-[4/5] w-full rounded-[12px] object-cover object-[center_28%]"
      />
      <figcaption className="mt-3 text-sm leading-relaxed text-secondary">{caption}</figcaption>
    </figure>
  );
}
