/**
 * Tú and usted forms that do not belong on the advisory pages.
 * Possessive "tu" and the vos clitic "te" are allowed. "estás" is shared by vos.
 */
const TUTEO =
  /\b(tienes|quieres|puedes|debes|sabes|haces|necesitas|eres|dices|vienes|pones|escríbeme|escribeme|cuéntame|usted|ustedes|tú)\b/i;

export function tuteoHit(text: string): string | null {
  return text.match(TUTEO)?.[0] ?? null;
}
