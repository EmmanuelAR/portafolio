import { isRedirectError } from "next/dist/client/components/redirect-error";
import Clinicas from "./clinicas/page";
import Tiendas from "./tiendas/page";
import Servicios from "./servicios/page";
import sitemap from "@/app/sitemap";
import { pageUrl } from "@/lib/meta";
import { SITE_URL } from "@/lib/site";

const pages = [
  ["clinicas", Clinicas],
  ["tiendas", Tiendas],
  ["servicios", Servicios],
] as const;

const nichePaths = ["/asesorias/clinicas", "/asesorias/tiendas", "/asesorias/servicios"] as const;

function redirectDigest(error: unknown): string {
  return String((error as { digest?: string }).digest ?? error);
}

test("business URLs redirect 307 into the single asesorías landing", async () => {
  for (const [id, Page] of pages) {
    try {
      await Page({ searchParams: Promise.resolve({}) });
      throw new Error(`expected redirect for ${id}`);
    } catch (error) {
      expect(isRedirectError(error)).toBe(true);
      const digest = redirectDigest(error);
      expect(digest).toContain(`/asesorias?demo=${id}`);
      expect(digest).toMatch(/;307;$/);
    }
  }

  try {
    await Clinicas({ searchParams: Promise.resolve({ lang: "en", utm_source: "instagram" }) });
    throw new Error("expected english redirect");
  } catch (error) {
    expect(isRedirectError(error)).toBe(true);
    const digest = redirectDigest(error);
    expect(digest).toContain("demo=clinicas");
    expect(digest).toContain("lang=en");
    expect(digest).toContain("utm_source=instagram");
    expect(digest).toMatch(/;307;$/);
  }
});

test("sitemap lists only the 200 pages with es/en hreflang and omits niche redirects", () => {
  const entries = sitemap();
  const urls = entries.map((item) => item.url);
  expect(urls).toEqual([`${SITE_URL}`, `${SITE_URL}/portafolio`, `${SITE_URL}/asesorias`]);

  for (const path of ["/", "/portafolio", "/asesorias"] as const) {
    const item = entries.find((entry) => entry.url === pageUrl(path, "es"));
    expect(item?.alternates?.languages).toEqual({
      es: pageUrl(path, "es"),
      en: pageUrl(path, "en"),
    });
  }

  const serialized = JSON.stringify(entries);
  for (const path of nichePaths) {
    expect(serialized).not.toContain(path);
  }
  expect(urls.some((url) => url.includes("/asesorias/el-empleado-que-no-se-cansa"))).toBe(false);
  expect(serialized).not.toContain("/material");
});
