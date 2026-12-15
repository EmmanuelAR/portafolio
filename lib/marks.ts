import type { Lang } from "./i18n";
import {
  isGeneralMessage,
  whatsappMessage,
  whatsappMessageForSource,
  type MessageKey,
} from "./asesoriaLanding";

export type MarkGroup = "problem" | "business" | "topic";

export interface Mark {
  id: string;
  /** Hero blank, or the topic named in call notes. */
  label: string;
  /** Noun phrase for "Mi negocio es …" / "My business is …". */
  phrase?: string;
  group: MarkGroup;
}

export interface BusinessFill {
  label: string;
  phrase?: string;
}

function joinList(items: string[], conjunction: string): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} ${conjunction} ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} ${conjunction} ${items[items.length - 1]}`;
}

function fillBlanks(template: string, business: string, problem: string): string {
  const parts = template.split("___");
  if (parts.length !== 3) return template;
  return `${parts[0]}${business || "___"}${parts[1]}${problem || "___"}${parts[2]}`;
}

/**
 * Hero messages fill their two blanks. Instagram visits keep the Instagram
 * text and append a sentence. Anything else is returned unchanged by
 * `visitorWhatsapp`, and an empty selection returns the template verbatim.
 */
export function composeWhatsapp({
  lang,
  template,
  instagramTemplate,
  business,
  problems,
}: {
  lang: Lang;
  template: string;
  instagramTemplate?: string | null;
  business?: BusinessFill | null;
  problems: string[];
}): string {
  const businessLabel = business?.label?.trim() ?? "";
  const businessPhrase = business?.phrase?.trim() || businessLabel;
  const problem = joinList(problems, lang === "es" ? "y" : "and");
  const marked = Boolean(businessLabel || problem);

  if (instagramTemplate) {
    if (!marked) return instagramTemplate;
    const sentences = [
      businessPhrase
        ? lang === "es"
          ? `Mi negocio es ${businessPhrase}.`
          : `My business is ${businessPhrase}.`
        : "",
      problem
        ? lang === "es"
          ? `Mi principal problema es ${problem}.`
          : `My main problem is ${problem}.`
        : "",
    ].filter(Boolean);
    return `${instagramTemplate} ${sentences.join(" ")}`;
  }

  if (!marked) return template;
  return fillBlanks(template, businessLabel, problem);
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

/** General CTAs pick up the visitor's marks. Package cards do not. */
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
  const instagram = utmSource === "instagram" && isGeneralMessage(key);
  if (!instagram && key !== "hero") return base;
  const business = marks.find((mark) => mark.group === "business") ?? null;
  const problems = marks.filter((mark) => mark.group === "problem").map((mark) => mark.label);
  return composeWhatsapp({
    lang,
    template: whatsappMessage(lang, "hero"),
    instagramTemplate: instagram ? base : null,
    business,
    problems,
  });
}
