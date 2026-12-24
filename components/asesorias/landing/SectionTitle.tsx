import Marked from "@/components/Marked";
import { titleMarkup } from "@/lib/titleMark";

export const SECTION_TITLE =
  "max-w-[18ch] text-3xl font-semibold leading-[1.18] tracking-tight-brand text-balance sm:text-5xl sm:leading-[1.14]";

export default function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className={SECTION_TITLE}>
      <Marked text={titleMarkup(children)} />
    </h2>
  );
}
