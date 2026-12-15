/** Flags a public price or an investment teaser. Computed calculator output is checked separately. */
export function publicPriceHit(text: string): string | null {
  if (text.includes("₡")) return "₡";
  if (/colones/i.test(text)) return "colones";
  if (/\$\s?\d/.test(text)) return "$";
  if (/\bUSD\b/.test(text)) return "USD";
  if (text.includes("50.000")) return "50.000";
  if (/desde\s*[$₡]?\s*\d/i.test(text)) return "desde";
  if (/desde(?:\W+[^\W\d]+){0,4}\W+\d/i.test(text)) return "desde-near";
  return null;
}
