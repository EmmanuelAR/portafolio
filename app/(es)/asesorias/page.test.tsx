import { render, screen } from "@testing-library/react";
import AsesoriasIndex from "@/components/asesorias/AsesoriasIndex";
import EnglishAsesoriasPage, { metadata as en } from "@/app/en/asesorias/page";
import AsesoriasPage, { metadata as es } from "./page";
import { getAdvisory, type Advisory } from "@/lib/asesorias";
import { asesoriasPageKeywords } from "@/lib/meta";
import { publicPriceHit } from "@/lib/publicPrice";
import { SITE_URL } from "@/lib/site";
import { NAME } from "@/lib/content";

const advisory = getAdvisory("el-empleado-que-no-se-cansa")!;
const KEYWORDS =
  "automatización de negocios Costa Rica, inteligencia artificial para empresas Costa Rica, consultoría de inteligencia artificial, automatización de WhatsApp para negocios, implementación de IA para pymes";

beforeEach(() => {
  window.history.pushState({}, "", "/asesorias");
});

test("a single service renders the commercial landing on /asesorias", () => {
  render(<AsesoriasPage />);

  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Tu negocio puede hacer más, sin que vos tengás que trabajar más.",
    })
  ).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: /Tu negocio necesita un empleado más/ })).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Escribime por WhatsApp" })).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 3, name: "¿Cuánto cuesta?" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 3, name: "¿Cuánto tarda y qué me queda funcionando?" })).toBeInTheDocument();
  expect(screen.getByText("Recomendaciones y próximos pasos.")).toBeInTheDocument();
  expect(document.getElementById("sesion")).toHaveTextContent("Sesión de automatización");
  expect(document.getElementById("sesion")).toHaveTextContent(
    "El consumo de API y las licencias de herramientas van aparte."
  );
  expect(document.getElementById("paquetes")).toHaveTextContent("Implementación completa");
  expect(document.getElementById("paquetes")).toHaveTextContent("Diagnóstico");
  expect(document.getElementById("paquetes")).toHaveTextContent("Mapa inicial · 1 sesión");
  expect(document.body.textContent).not.toMatch(/Business Automation Session|Business Setup|\bDiscovery\b/);
  expect(document.getElementById("faq")).toHaveTextContent("te damos el precio exacto antes de empezar.");
  expect(
    screen.getByText("Servicio independiente. No es un servicio oficial ni está afiliado a ninguna empresa.")
  ).toBeInTheDocument();
  expect(screen.getAllByRole("link", { name: "asesorías" })[0]).toHaveAttribute("href", "/asesorias");

  const scripts = document.querySelectorAll('script[type="application/ld+json"]');
  const blocks = [...scripts].map((node) => JSON.parse(node.innerHTML));
  expect(blocks.map((block) => block["@type"])).toEqual(["Service", "FAQPage"]);
  const visibleFaq = [...document.querySelectorAll("#faq h3")].map((node) => ({
    question: node.textContent,
    answer: node.nextElementSibling?.textContent,
  }));
  expect(blocks[1].mainEntity).toEqual(
    visibleFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    }))
  );
  expect(JSON.stringify(blocks)).not.toMatch(/offers|price|priceRange|aggregateRating|review/i);
  expect(JSON.stringify(blocks)).toContain("Implementación completa");
  expect(JSON.stringify(blocks)).not.toMatch(/Business Automation Session|Business Setup|\bDiscovery\b/);
  expect(publicPriceHit(document.body.textContent ?? "")).toBeNull();
  expect(publicPriceHit(JSON.stringify(blocks))).toBeNull();
});

test("english /asesorias is the same landing and keeps lang on internal links", () => {
  window.history.pushState({}, "", "/asesorias?lang=en");
  render(<EnglishAsesoriasPage />);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Your business can do more, without you having to work more."
  );
  expect(screen.getAllByRole("link", { name: "Consulting" })[0]).toHaveAttribute("href", "/asesorias?lang=en");
  expect(screen.getAllByRole("link", { name: "I want to automate my business" }).length).toBeGreaterThan(0);
  expect(document.getElementById("sesion")).toHaveTextContent("Business Automation Session");
  expect(document.getElementById("paquetes")).toHaveTextContent("Business Setup");
  expect(document.getElementById("paquetes")).toHaveTextContent("Discovery");
  expect(document.getElementById("paquetes")).toHaveTextContent("Diagnosis · 1 session");
  expect(document.body.textContent).not.toContain("Sesión de automatización");
  expect(document.body.textContent).not.toContain("Implementación completa");
  expect(publicPriceHit(document.body.textContent ?? "")).toBeNull();
});

test("index switches on the number of services", () => {
  const other: Advisory = {
    ...advisory,
    slug: "otra-asesoria",
    es: { ...advisory.es, title: "Otra asesoría", hookShort: "Otro gancho" },
    en: { ...advisory.en, title: "Another advisory", hookShort: "Another hook" },
  };

  const single = render(<AsesoriasIndex lang="es" advisories={[advisory]} />);
  expect(
    screen.getByRole("heading", { level: 1, name: "Tu negocio puede hacer más, sin que vos tengás que trabajar más." })
  ).toBeInTheDocument();
  single.unmount();

  window.history.pushState({}, "", "/asesorias");
  render(<AsesoriasIndex lang="es" advisories={[advisory, other]} />);
  expect(screen.getByRole("heading", { level: 1, name: /Tu negocio necesita un empleado más/ })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /El empleado que no se cansa/ })).toHaveAttribute(
    "href",
    "/asesorias/el-empleado-que-no-se-cansa"
  );
});

test("/asesorias metadata is the landing title, description, canonical, and og image", () => {
  expect(advisory.es.metaTitle).toBe("Automatización de negocios con IA en Costa Rica · Emmanuel Agüero");
  expect(advisory.en.metaTitle).toBe("Business automation with AI in Costa Rica · Emmanuel Agüero");
  expect(es.title).toEqual({ absolute: advisory.es.metaTitle });
  expect(es.description).toBe(advisory.es.metaDescription);
  expect(es.keywords).toBe(asesoriasPageKeywords);
  expect(es.keywords).toBe(KEYWORDS);
  expect(es.alternates?.canonical).toBe(`${SITE_URL}/asesorias`);
  expect(es.openGraph).toMatchObject({
    url: `${SITE_URL}/asesorias`,
    title: advisory.es.metaTitle,
    description: advisory.es.metaDescription,
  });
  expect(publicPriceHit(`${es.title} ${es.description} ${es.keywords}`)).toBeNull();
  expect(publicPriceHit(`${en.title} ${en.description}`)).toBeNull();
  expect(es.openGraph?.images).toEqual([
    {
      url: `${SITE_URL}/asesorias/opengraph-image`,
      width: 1200,
      height: 630,
      alt: `Automatización de negocios con IA en Costa Rica — ${NAME}`,
    },
  ]);
  expect(en.alternates?.canonical).toBe(`${SITE_URL}/asesorias?lang=en`);
  expect(en.openGraph?.images).toEqual([
    {
      url: `${SITE_URL}/asesorias/opengraph-image?lang=en`,
      width: 1200,
      height: 630,
      alt: `Business automation with AI in Costa Rica — ${NAME}`,
    },
  ]);
});
