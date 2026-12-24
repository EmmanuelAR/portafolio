import Marked from "@/components/Marked";
import { titleMarkup } from "@/lib/titleMark";

export const SECTION_TITLE =
  "max-w-[18ch] text-title font-semibold text-balance";

export default function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className={SECTION_TITLE}>
      <Marked text={titleMarkup(children)} />
    </h2>
  );
}
