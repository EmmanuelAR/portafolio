"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export type Lang = "en" | "es";

const Ctx = createContext<{ lang: Lang } | null>(null);

/**
 * The language comes from the route. `?lang=en` is rewritten to the static
 * `/en` tree in next.config.ts, and the switch is a full page load.
 */
export function LanguageProvider({
  children,
  initialLang = "es",
}: {
  children: ReactNode;
  initialLang?: Lang;
}) {
  useEffect(() => {
    document.documentElement.lang = initialLang;
  }, [initialLang]);

  return <Ctx.Provider value={{ lang: initialLang }}>{children}</Ctx.Provider>;
}

export function useLang(): { lang: Lang } {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}

/** Prerendering sees the internal `/en/…` path. Visitors only ever see the public one. */
export function publicPath(path: string): string {
  return path.replace(/^\/en(?=\/|$)/, "") || "/";
}

export function usePublicPathname(): string {
  const path = usePathname();
  return publicPath(path || (typeof window !== "undefined" ? window.location.pathname : "/"));
}

const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};

export function useAlternateUrl(): { esUrl: string; enUrl: string } {
  const pathname = usePublicPathname();
  // Static HTML has no query string. Campaign parameters join the links after hydration.
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");

  const params = new URLSearchParams(search);
  params.delete("lang");
  const esUrl = params.size ? `${pathname}?${params}` : pathname;
  params.set("lang", "en");

  return { esUrl, enUrl: `${pathname}?${params}` };
}

export function useLinkWithLang(): (href: string) => string {
  const { lang } = useLang();
  return (href: string) => {
    if (lang !== "en") return href;
    if (href.startsWith("http") || href.startsWith("#")) return href;
    const separator = href.includes("?") ? "&" : "?";
    return `${href}${separator}lang=en`;
  };
}
