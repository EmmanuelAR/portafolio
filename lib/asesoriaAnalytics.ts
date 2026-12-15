import { trackMeta, trackMetaCustom } from "./metaPixel";

const UTM_KEY = "asesorias-utm";
const UTM_FIELDS = ["utm_source", "utm_medium", "utm_campaign"] as const;
const AB_COOKIE = "asesoria_headline";

export type AdvisoryEvent = "section_view" | "cta_click" | "calculator_use";

/** Headline experiment stays off until NEXT_PUBLIC_ASESORIA_AB=1. Production keeps variant A. */
export function headlineAbEnabled(): boolean {
  return process.env.NEXT_PUBLIC_ASESORIA_AB === "1";
}

export function deviceType(): "mobile" | "desktop" {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return "desktop";
  return window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop";
}

/** Same browser keeps the variant it was assigned. Ignored entirely while the flag is off. */
export function headlineVariant(): "a" | "b" {
  if (!headlineAbEnabled() || typeof document === "undefined") return "a";
  const match = document.cookie.match(/(?:^|; )asesoria_headline=([ab])/);
  if (match?.[1] === "a" || match?.[1] === "b") return match[1];
  const assigned = Math.random() < 0.5 ? "a" : "b";
  document.cookie = `${AB_COOKIE}=${assigned}; path=/; max-age=15552000; samesite=lax`;
  return assigned;
}

export function captureUtm(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const found: Record<string, string> = {};
  for (const key of UTM_FIELDS) {
    const value = params.get(key)?.trim();
    if (value) found[key] = value.slice(0, 80);
  }
  if (Object.keys(found).length === 0) return;
  try {
    const prev = JSON.parse(sessionStorage.getItem(UTM_KEY) || "{}") as Record<string, unknown>;
    const next: Record<string, string> = {};
    for (const key of UTM_FIELDS) {
      const value = found[key] ?? (typeof prev[key] === "string" ? prev[key] : "");
      if (value) next[key] = value;
    }
    sessionStorage.setItem(UTM_KEY, JSON.stringify(next));
  } catch {
    /* sessionStorage can throw in private mode */
  }
}

export function readUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = JSON.parse(sessionStorage.getItem(UTM_KEY) || "{}") as Record<string, unknown>;
    const out: Record<string, string> = {};
    for (const key of UTM_FIELDS) {
      if (typeof raw[key] === "string" && raw[key]) out[key] = raw[key];
    }
    return out;
  } catch {
    return {};
  }
}

function trackVercel(name: string, props: Record<string, string>): void {
  if (typeof window === "undefined") return;
  void import("@vercel/analytics")
    .then(({ track }) => track(name, props))
    .catch(() => {});
}

/** GA4 forwards only when NEXT_PUBLIC_GA4_ID is set and gtag already exists. No script is injected. */
function trackGa4(name: string, props: Record<string, string>): void {
  const id = process.env.NEXT_PUBLIC_GA4_ID?.trim() ?? "";
  if (!id || typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", name, props);
}

export function trackAdvisory(
  name: AdvisoryEvent,
  params: Record<string, string> = {},
  options?: { contact?: boolean }
): void {
  const payload: Record<string, string> = {
    ...params,
    device: deviceType(),
    variant: headlineVariant(),
    ...readUtm(),
  };
  if (options?.contact) {
    trackMeta("Contact", {
      content_name: payload.button_id || name,
      device: payload.device,
    });
  }
  trackMetaCustom(name, payload);
  trackVercel(name, payload);
  trackGa4(name, payload);
}
