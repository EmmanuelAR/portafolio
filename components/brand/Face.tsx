import Image from "next/image";
import type { Expression } from "@/components/Avatar";

/**
 * Header and 404 faces are drawn at 28–36px. These 96px sources stay sharp on
 * retina without downloading the 800px masters.
 */
const HEADER_AVATARS: Record<Expression, string> = {
  smile: "/brand/avatar-smile-96.webp",
  calm: "/brand/avatar-calm-96.webp",
  serious: "/brand/avatar-serious-96.webp",
  tired: "/brand/avatar-tired-96.webp",
  logo: "/brand/avatar-logo-96.webp",
};

/** A brand face. The header uses FaceLive; the 404 page passes an expression. */
export function Face({
  expression,
  priority = false,
}: {
  expression: Expression;
  priority?: boolean;
}) {
  return (
    <span className="face relative block h-7 w-7 shrink-0 sm:h-9 sm:w-9">
      <Image
        key={expression}
        src={HEADER_AVATARS[expression]}
        alt=""
        fill
        unoptimized
        priority={priority}
        className="object-contain face-in"
      />
    </span>
  );
}
