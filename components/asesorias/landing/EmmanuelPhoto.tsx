import Image from "next/image";
import { EMMANUEL_PHOTO } from "@/lib/asesoriaLanding";

export default function EmmanuelPhoto({
  priority = false,
  sizes,
}: {
  priority?: boolean;
  sizes: string;
}) {
  return (
    <Image
      src={EMMANUEL_PHOTO.src}
      alt={EMMANUEL_PHOTO.alt}
      width={EMMANUEL_PHOTO.width}
      height={EMMANUEL_PHOTO.height}
      sizes={sizes}
      priority={priority}
      className="aspect-[4/5] w-full rounded-[4px] object-cover object-[center_35%]"
    />
  );
}
