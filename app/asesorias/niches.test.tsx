import { fireEvent, render, screen } from "@testing-library/react";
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
    expect(
      screen.getByText(
        "El pago es por SINPE Móvil o transferencia bancaria. Te pasamos los detalles y el diagnóstico por WhatsApp."
      )
    ).toBeInTheDocument();
    const demo = screen.getByText("Ejemplo ilustrativo");
    const heroCta = screen.getAllByRole("link", { name: "Quiero automatizar mi negocio" })[0];
    expect(screen.getByRole("heading", { level: 1 }).parentElement).toContainElement(heroCta);
    expect(heroCta.compareDocumentPosition(demo) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    process.env.NEXT_PUBLIC_META_PIXEL_ID = "123456789012345";
    const fbq = vi.fn();
    window.fbq = fbq;
    fireEvent.click(heroCta);
    const clicks = fbq.mock.calls.filter((call) => call[0] === "trackCustom" && call[1] === "cta_click");
    expect(clicks.at(-1)?.[2]).toMatchObject({
      button_id: `hero_${id}`,
      location: `hero_${id}`,
      type: "whatsapp",
    });
    delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    delete window.fbq;
    const blocks = [...document.querySelectorAll('script[type="application/ld+json"]')].map((node) =>
      JSON.parse(node.innerHTML)
    );
    const faq = blocks.find((block) => block["@type"] === "FAQPage");
    const visible = [...document.querySelectorAll("#faq h3")].map((node) => ({
      question: node.textContent,
      answer: node.nextElementSibling?.textContent,
    }));
    expect(faq?.mainEntity).toEqual(
      visible.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      }))
    );
    expect(visible.map((item) => item.question)).toEqual(
      expect.arrayContaining([
        "¿Qué tengo que traer?",
        "¿Puedo contratar solo una sesión?",
        "¿Qué pasa después de los 7 días?",
        "¿Puedo contratar soporte mensual?",
        "¿Cuánto tarda una implementación?",
      ])
    );
    expect(publicPriceHit(JSON.stringify(faq))).toBeNull();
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

test("english clinic page translates the hero cta, faq, and payment step", async () => {
  window.history.pushState({}, "", "/asesorias/clinicas?lang=en");
  render(await Clinicas({ searchParams: Promise.resolve({ lang: "en" }) }));
  const demo = screen.getByText("Illustrative example");
  const heroCta = screen.getAllByRole("link", { name: "I want to automate my business" })[0];
  expect(screen.getByRole("heading", { level: 1 }).parentElement).toContainElement(heroCta);
  expect(heroCta.compareDocumentPosition(demo) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(heroCta).toHaveAttribute("href", whatsappUrl(whatsappMessage("en", "clinicas")));
  expect(screen.getByRole("heading", { level: 3, name: "How long does an implementation take?" })).toBeInTheDocument();
  expect(screen.getByText(/we give you the timing in the diagnosis/)).toBeInTheDocument();
  expect(
    screen.getByText(
      "Payment is by SINPE Móvil or bank transfer. We send you the details and the diagnosis on WhatsApp."
    )
  ).toBeInTheDocument();
  expect(
    screen.getByText("Independent service. Not an official service and not affiliated with any company.")
  ).toBeInTheDocument();
  expect(publicPriceHit(document.body.textContent ?? "")).toBeNull();
  const faq = [...document.querySelectorAll('script[type="application/ld+json"]')]
    .map((node) => JSON.parse(node.innerHTML))
    .find((block) => block["@type"] === "FAQPage");
  const visible = [...document.querySelectorAll("#faq h3")].map((node) => node.textContent);
  expect(faq.mainEntity.map((item: { name: string }) => item.name)).toEqual(visible);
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
