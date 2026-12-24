import { render, screen } from "@testing-library/react";
import nextConfig from "@/next.config";
import { LanguageProvider, publicPath, useAlternateUrl, useLang } from "./i18n";

function Probe() {
  const { lang } = useLang();
  const { esUrl, enUrl } = useAlternateUrl();
  return (
    <p>
      <span data-testid="lang">{lang}</span>
      <a href={esUrl}>es</a>
      <a href={enUrl}>en</a>
    </p>
  );
}

function at(url: string, lang?: "es" | "en") {
  window.history.pushState({}, "", url);
  render(
    <LanguageProvider initialLang={lang}>
      <Probe />
    </LanguageProvider>
  );
}

test("spanish is the default whatever the browser or an old preference says", () => {
  localStorage.setItem("portfolio-lang", "en");
  Object.defineProperty(navigator, "language", { configurable: true, get: () => "en-US" });
  at("/asesorias");
  expect(screen.getByTestId("lang")).toHaveTextContent("es");
  expect(document.documentElement.lang).toBe("es");
});

test("the route decides the language", () => {
  at("/portafolio?lang=en", "en");
  expect(screen.getByTestId("lang")).toHaveTextContent("en");
  expect(document.documentElement.lang).toBe("en");
});

test("the language links keep campaign parameters and the public path", () => {
  at("/asesorias?utm_source=instagram&lang=en", "en");
  expect(screen.getByRole("link", { name: "es" })).toHaveAttribute("href", "/asesorias?utm_source=instagram");
  expect(screen.getByRole("link", { name: "en" })).toHaveAttribute(
    "href",
    "/asesorias?utm_source=instagram&lang=en"
  );
});

test("the internal english path never leaks", () => {
  expect(publicPath("/en")).toBe("/");
  expect(publicPath("/en/portafolio")).toBe("/portafolio");
  expect(publicPath("/enlaces")).toBe("/enlaces");
  expect(publicPath("/")).toBe("/");
});

test("only the exact ?lang=en rewrites, and /en redirects to the public address", async () => {
  const rewrites = await nextConfig.rewrites!();
  const before = Array.isArray(rewrites) ? [] : rewrites.beforeFiles!;
  expect(before.map((rule) => [rule.source, rule.destination])).toEqual([
    ["/", "/en"],
    ["/portafolio", "/en/portafolio"],
    ["/asesorias", "/en/asesorias"],
  ]);
  for (const rule of before) {
    expect(rule.has).toEqual([{ type: "query", key: "lang", value: "en" }]);
  }
  const redirects = await nextConfig.redirects!();
  expect(redirects.filter((rule) => rule.source.startsWith("/en"))).toEqual([
    { source: "/en", destination: "/?lang=en", permanent: false },
    { source: "/en/:path+", destination: "/:path+?lang=en", permanent: false },
  ]);
});
