import { isRedirectError } from "next/dist/client/components/redirect-error";
import Clinicas from "./clinicas/page";
import Tiendas from "./tiendas/page";
import Servicios from "./servicios/page";
import sitemap from "@/app/sitemap";
import { SITE_URL } from "@/lib/site";

const pages = [
  ["clinicas", Clinicas],
  ["tiendas", Tiendas],
  ["servicios", Servicios],
] as const;

test("business URLs redirect into the single asesorías landing", async () => {
  for (const [id, Page] of pages) {
    try {
      await Page({ searchParams: Promise.resolve({}) });
      throw new Error(`expected redirect for ${id}`);
    } catch (error) {
      expect(isRedirectError(error)).toBe(true);
      expect(String((error as { digest?: string }).digest ?? error)).toContain(
        `/asesorias?demo=${id}`
      );
    }
  }

  try {
    await Clinicas({ searchParams: Promise.resolve({ lang: "en", utm_source: "instagram" }) });
    throw new Error("expected english redirect");
  } catch (error) {
    expect(isRedirectError(error)).toBe(true);
    const digest = String((error as { digest?: string }).digest ?? error);
    expect(digest).toContain("demo=clinicas");
    expect(digest).toContain("lang=en");
    expect(digest).toContain("utm_source=instagram");
  }
});

test("sitemap lists the business pages and still omits the folded detail url", () => {
  const urls = sitemap().map((item) => item.url);
  expect(urls).toContain(`${SITE_URL}/asesorias`);
  expect(urls).toContain(`${SITE_URL}/asesorias/clinicas`);
  expect(urls).toContain(`${SITE_URL}/asesorias/tiendas`);
  expect(urls).toContain(`${SITE_URL}/asesorias/servicios`);
  expect(urls.some((url) => url.includes("/asesorias/el-empleado-que-no-se-cansa"))).toBe(false);
  expect(urls.join("\n")).not.toContain("/material");
});
