import { render, screen } from "@testing-library/react";
import Clinicas from "./clinicas/page";
import Tiendas from "./tiendas/page";
import Servicios from "./servicios/page";
import sitemap from "@/app/sitemap";
import { whatsappUrl } from "@/lib/asesorias";
import { whatsappMessage } from "@/lib/asesoriaLanding";
import { publicPriceHit } from "@/lib/publicPrice";
import { SITE_URL } from "@/lib/site";

const pages = [
  ["clinicas", Clinicas],
  ["tiendas", Tiendas],
  ["servicios", Servicios],
] as const;

test("each business page has its own example, whatsapp message, disclaimer, and no price", async () => {
  for (const [id, Page] of pages) {
    const view = render(await Page({ searchParams: Promise.resolve({}) }));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText("Ejemplo ilustrativo")).toBeInTheDocument();
    const ctas = screen.getAllByRole("link", { name: "Quiero automatizar mi negocio" });
    expect(ctas.length).toBeGreaterThan(0);
    for (const cta of ctas) {
      expect(cta).toHaveAttribute("href", whatsappUrl(whatsappMessage("es", id)));
    }
    expect(
      screen.getByText("Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa.")
    ).toBeInTheDocument();
    expect(screen.getByText("Te pasamos los detalles y el diagnóstico por WhatsApp.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "¿Cuánto cuesta?" })).toBeInTheDocument();
    expect(document.body.innerHTML).not.toContain("docs.google.com");
    expect(screen.queryByText(/próximamente|placeholder|secuencia por grabar/i)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Material" })).toHaveAttribute("rel", "nofollow");
    const text = document.body.textContent ?? "";
    expect(publicPriceHit(text)).toBeNull();
    expect(text.toLowerCase()).not.toMatch(/spacex/);
    const schema = document.querySelector('script[type="application/ld+json"]');
    expect(JSON.parse(schema?.innerHTML ?? "{}")["@type"]).toBe("ProfessionalService");
    expect(publicPriceHit(schema?.innerHTML ?? "")).toBeNull();
    view.unmount();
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
