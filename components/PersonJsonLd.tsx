import type { Lang } from "@/lib/i18n";
import { personJsonLd } from "@/lib/meta";

/** Only on the pages about Emmanuel. Other pages point at the same `@id`. */
export default function PersonJsonLd({ lang }: { lang: Lang }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(lang)) }}
    />
  );
}
