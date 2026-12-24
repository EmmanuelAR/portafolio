import type { Lang } from "./i18n";
import { HERO_MESSAGE, whatsappMessageForSource, type MessageKey } from "./asesoriaLanding";

export type MarkGroup = "problem" | "business" | "topic";

export interface Mark {
  id: string;
  /** First-person clause for a problem, or the topic named in call notes. */
  label: string;
  /** Noun phrase for "Tengo …" / "I have …". */
  phrase?: string;
  group: MarkGroup;
}

function joinList(items: string[], conjunction: string): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} ${conjunction} ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} ${conjunction} ${items[items.length - 1]}`;
}

/** One natural sentence with what the visitor marked, or "" when nothing is marked. */
export function marksSentence(lang: Lang, marks: Mark[]): string {
  const business = marks.find((mark) => mark.group === "business");
  const owned = business ? (business.phrase ?? business.label).trim() : "";
  const problems = marks.filter((mark) => mark.group === "problem").map((mark) => mark.label);

  const que = lang === "es" ? "que" : "that";
  const list = joinList(
    problems.map((problem) => `${que} ${problem}`),
    lang === "es" ? "y" : "and"
  );
  const plural = problems.length > 1;
  const lead =
    lang === "es"
      ? plural
        ? "mis principales problemas son"
        : "mi principal problema es"
      : plural
        ? "my main problems are"
        : "my main problem is";
  const problemClause = list ? `${lead} ${list}` : "";
  const businessClause = owned ? `${lang === "es" ? "Tengo" : "I have"} ${owned}` : "";

  if (businessClause && problemClause) {
    return `${businessClause} ${lang === "es" ? "y" : "and"} ${problemClause}.`;
  }
  if (businessClause) return `${businessClause}.`;
  if (problemClause) return `${problemClause[0].toUpperCase()}${problemClause.slice(1)}.`;
  return "";
}

export function composeCallNotes(topics: string[], lang: Lang): string {
  if (topics.length === 0) return "";
  const list = topics.join(", ");
  return lang === "es" ? `Quiero hablar de: ${list}.` : `I want to talk about: ${list}.`;
}

export function composeMailto(email: string, notes: string, lang: Lang): string {
  if (!notes) return `mailto:${email}`;
  const subject = lang === "es" ? "Hablemos" : "Let's talk";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(notes)}`;
}

/**
 * The hero and the 15-minute call pick up the visitor's marks, and so does any
 * general CTA on an Instagram visit. Package cards keep their own text.
 */
export function visitorWhatsapp({
  lang,
  key,
  utmSource,
  marks,
}: {
  lang: Lang;
  key: MessageKey;
  utmSource?: string | null;
  marks: Mark[];
}): string {
  const base = whatsappMessageForSource(lang, key, utmSource);
  const instagram = base !== whatsappMessageForSource(lang, key);
  if (!instagram && key !== "hero" && key !== "exploratory") return base;

  const sentence = marksSentence(lang, marks);
  if (!sentence) return base;
  if (instagram || key === "exploratory") return `${base} ${sentence}`;
  const { opening, ask } = HERO_MESSAGE[lang];
  return `${opening} ${sentence} ${ask}`;
}
