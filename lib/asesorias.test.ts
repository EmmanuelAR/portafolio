import { asesoriasUi, getAdvisory, landingWhatsappMessage, whatsappUrl } from "./asesorias";
import { landingCopy, whatsappMessage } from "./asesoriaLanding";
import { LINKS } from "./content";
import { publicPriceHit } from "./publicPrice";

const MESSAGE = "Hola Emmanuel, quiero automatizar mi negocio. Tengo un negocio de ___ y mi principal problema es ___.";

test("landing WhatsApp link reuses the site number and the hero message", () => {
  expect(LINKS.whatsapp).toBe("https://wa.me/50684339541");
  expect(landingWhatsappMessage("es")).toBe(MESSAGE);
  expect(whatsappUrl(MESSAGE)).toBe(`https://wa.me/50684339541?text=${encodeURIComponent(MESSAGE)}`);
  expect(whatsappMessage("es", "discovery")).toBe("Hola, me interesa el diagnóstico Discovery.");
  expect(whatsappMessage("es", "setup")).toBe("Hola, me interesa implementar automatizaciones en mi negocio.");
  expect(whatsappMessage("es", "monthly")).toBe("Hola, quiero conocer más sobre el acompañamiento mensual.");
});

test("landing copy stays plural outside the bio and publishes no price", () => {
  const es = landingCopy("es");
  const en = landingCopy("en");
  expect(es.faq.find((item) => item.question === "¿Cuánto cuesta?")?.answer).toBe(
    "Escribinos por WhatsApp y te pasamos el detalle según tu negocio."
  );
  expect(es.bio.startsWith("Soy Emmanuel")).toBe(true);
  expect(es.problemsClose).toMatch(/esta asesoría es para vos/);
  const outsideBio = JSON.stringify({ ...es, bio: "", quote: "", projects: [] });
  expect(outsideBio).not.toMatch(/\bsoy\b|\bte enseño\b|\bescribime\b/i);
  expect(publicPriceHit(JSON.stringify({ es, en }))).toBeNull();
  expect(JSON.stringify({ es, en })).not.toMatch(/spacex/i);
});

test("catalog prefill stays the longer advisory message", () => {
  const copy = getAdvisory("el-empleado-que-no-se-cansa")!.es;
  expect(copy.whatsappMessage).toContain("me interesa la asesoría");
  expect(copy.whatsappMessage).not.toBe(MESSAGE);
  expect(copy.disclaimers[0]).toContain("oficial");
  expect(copy.payment).toBe("Pago único · SINPE Móvil o transferencia");
});

test("english back link says consulting, not advisories", () => {
  expect(asesoriasUi.en.backToList).toBe("all consulting");
  expect(asesoriasUi.en.backToList.toLowerCase()).not.toContain("advisories");
  expect(asesoriasUi.es.backToList).toBe("todas las asesorías");
});
