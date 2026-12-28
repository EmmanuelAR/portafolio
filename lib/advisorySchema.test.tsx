import { render } from "@testing-library/react";
import AdvisoryJsonLd from "@/components/asesorias/AdvisoryJsonLd";
import { faqPageJsonLd, nicheJsonLd, serviceJsonLd } from "./advisorySchema";
import { landingCopy } from "./asesoriaLanding";
import { PERSON_ID } from "./meta";
import { publicPriceHit } from "./publicPrice";
import { SITE_URL } from "./site";

const SLUG = "el-empleado-que-no-se-cansa";

test("spanish service json-ld points at the person and has no price", () => {
  const data = serviceJsonLd(SLUG, "es");
  expect(data).toMatchObject({
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Automatización e inteligencia artificial para negocios",
    serviceType: "Consultoría de inteligencia artificial",
    url: `${SITE_URL}/asesorias`,
    provider: { "@type": "Person", "@id": PERSON_ID },
  });
  const blob = JSON.stringify(data);
  expect(blob).not.toMatch(/offers|price|priceRange|aggregateRating|review/i);
  expect(publicPriceHit(blob)).toBeNull();
});

test("service url follows the public path for one service and for several", () => {
  expect(serviceJsonLd(SLUG, "es", [{ slug: SLUG }])?.url).toBe(`${SITE_URL}/asesorias`);
  expect(serviceJsonLd(SLUG, "en", [{ slug: SLUG }])?.url).toBe(`${SITE_URL}/asesorias?lang=en`);
  expect(serviceJsonLd(SLUG, "es", [{ slug: SLUG }, { slug: "otra" }])?.url).toBe(
    `${SITE_URL}/asesorias/${SLUG}`
  );
});

test("faq page json-ld copies the visible questions and has no price", () => {
  for (const lang of ["es", "en"] as const) {
    const data = faqPageJsonLd(SLUG, lang);
    const visible = landingCopy(lang).faq;
    expect(data?.mainEntity).toEqual(
      visible.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      }))
    );
    const duration = lang === "es" ? "¿Cuánto tarda y qué me queda funcionando?" : "How long does it take, and what is left running?";
    const bring = visible.find((item) =>
      lang === "es" ? item.question === "¿Qué tengo que traer?" : item.question === "What should I bring?"
    );
    expect(data?.mainEntity.some((item) => item.name === duration)).toBe(true);
    const tools = lang === "es" ? "¿Qué herramientas usan?" : "What tools do you use?";
    expect(data?.mainEntity.some((item) => item.name === tools)).toBe(true);
    expect(bring?.answer).not.toMatch(/formulario|filled in/i);
    expect(bring?.answer).toMatch(lang === "es" ? /Nada de contraseñas/ : /No passwords/);
    expect(publicPriceHit(JSON.stringify(data))).toBeNull();
    const blob = JSON.stringify(data);
    if (lang === "es") {
      expect(blob).toContain("Implementación completa");
      expect(blob).not.toMatch(/Business Automation Session|Business Setup|\bDiscovery\b/);
    } else {
      expect(blob).toContain("Business Setup");
      expect(blob).not.toContain("Implementación completa");
      expect(blob).not.toContain("Sesión de automatización");
    }
  }
  expect(faqPageJsonLd("otra", "es")).toBeNull();
});

test("landing scripts embed service and faq for the active language", () => {
  const view = render(<AdvisoryJsonLd slug={SLUG} lang="en" />);
  const scripts = view.container.querySelectorAll('script[type="application/ld+json"]');
  expect(scripts).toHaveLength(2);
  const parsed = [...scripts].map((node) => JSON.parse(node.innerHTML));
  expect(parsed.map((block) => block["@type"])).toEqual(["Service", "FAQPage"]);
  expect(parsed[1].mainEntity.some((item: { name: string }) => item.name === "How much does it cost?")).toBe(
    true
  );
  expect(publicPriceHit(JSON.stringify(parsed))).toBeNull();
});

test("niche schema has no price", () => {
  for (const id of ["clinicas", "tiendas", "servicios"] as const) {
    const data = nicheJsonLd(id, "es");
    expect(data["@type"]).toBe("Service");
    expect(data.url).toBe(`${SITE_URL}/asesorias/${id}`);
    expect(JSON.stringify(data)).not.toMatch(/offers|priceRange|aggregateRating/);
    expect(publicPriceHit(JSON.stringify(data))).toBeNull();
  }
});
