import Image from "next/image";
import { AVATARS, type Expression } from "@/components/Avatar";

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
        src={AVATARS[expression]}
        alt=""
        fill
        unoptimized
        priority={priority}
        className="object-contain face-in"
      />
    </span>
  );
}
