import { asesoriasUi, getAdvisory, landingWhatsappMessage, whatsappUrl } from "./asesorias";
import { INSTAGRAM_WHATSAPP, landingCopy, whatsappMessage, whatsappMessageForSource } from "./asesoriaLanding";
import { LINKS } from "./content";
import { publicPriceHit } from "./publicPrice";

const MESSAGE = "Hola Emmanuel, quiero automatizar una tarea de mi negocio. ¿Me ayudás a ver por dónde empezar?";

test("landing WhatsApp link reuses the site number and the hero message", () => {
  expect(LINKS.whatsapp).toBe("https://wa.me/50684339541");
  expect(landingWhatsappMessage("es")).toBe(MESSAGE);
  expect(whatsappUrl(MESSAGE)).toBe(`https://wa.me/50684339541?text=${encodeURIComponent(MESSAGE)}`);
  expect(whatsappMessage("es", "discovery")).toBe(
    "Hola, me interesa el paquete Discovery. Quiero saber qué puedo automatizar en mi negocio."
  );
  expect(whatsappMessage("es", "setup")).toBe(
    "Hola, me interesa el Business Setup. Quiero implementar automatizaciones en mi negocio."
  );
  expect(whatsappMessage("es", "monthly")).toBe(
    "Hola, me interesa el Acompañamiento mensual. Quiero seguir mejorando las automatizaciones de mi negocio."
  );
});

test("landing copy stays plural outside the bio and publishes no price", () => {
  const es = landingCopy("es");
  const en = landingCopy("en");
  expect(es.faq.find((item) => item.question === "¿Cuánto cuesta?")?.answer).toBe(
    "Depende de cuántas tareas querás automatizar y con qué herramientas. Contanos eso por WhatsApp y te damos el precio exacto antes de empezar."
  );
  expect(es.bio.startsWith("Soy Emmanuel")).toBe(true);
  expect(es.problemsClose).toMatch(/esta asesoría es para vos/);
  const outsideBio = JSON.stringify({ ...es, bio: "", projects: [] });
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

const BRING_ES =
  "Un ejemplo de tu proceso actual, las herramientas que usás con las cuentas abiertas y el principal problema. Nada de contraseñas.";
const BRING_EN =
  "An example of your current process, the tools you use with the accounts open, and the main problem. No passwords.";

test("the faq keeps seven questions and answers what people ask before writing", () => {
  const es = landingCopy("es");
  const en = landingCopy("en");
  expect(es.faq).toHaveLength(7);
  expect(en.faq).toHaveLength(7);
  expect(es.faqTitle).toBe("Preguntas frecuentes");
  expect(es.faq.find((item) => item.question === "¿Qué tengo que traer?")?.answer).toBe(BRING_ES);
  expect(en.faq.find((item) => item.question === "What should I bring?")?.answer).toBe(BRING_EN);
  expect(es.faq.find((item) => item.question === "¿Qué herramientas usan?")?.answer).toContain(
    "Las licencias o suscripciones van aparte y te avisamos antes."
  );
  expect(es.faq.find((item) => item.question === "¿Qué pasa después de los 7 días?")?.answer).toContain(
    "la sesión se contrata sola"
  );
  expect(new Set(es.faq.map((item) => item.question)).size).toBe(7);
});

test("the undecided get one starting point, the call, and Session is the only recommended package", () => {
  for (const lang of ["es", "en"] as const) {
    const copy = landingCopy(lang);
    expect(copy.packages.map((pack) => pack.id)).toEqual(["session", "setup", "monthly", "discovery"]);
    expect(copy.packages.filter((pack) => "recommended" in pack).map((pack) => pack.id)).toEqual(["session"]);
    expect(copy.undecided.body).toMatch(/15 min/);
    expect(copy.undecided.body).not.toContain("Discovery");
    expect(copy.start).toHaveLength(3);
    expect(copy.start[0].title).toMatch(/15/);
    expect(publicPriceHit(JSON.stringify(copy))).toBeNull();
  }
  expect(JSON.stringify(landingCopy("en"))).not.toMatch(/accompaniment/i);
});

test("instagram visits change general whatsapp messages and leave package cards alone", () => {
  const source = "instagram";
  for (const key of ["hero", "exploratory"] as const) {
    expect(whatsappMessageForSource("es", key, source)).toBe(INSTAGRAM_WHATSAPP.es);
    expect(whatsappMessageForSource("en", key, source)).toBe(INSTAGRAM_WHATSAPP.en);
  }
  for (const key of ["discovery", "sessionPackage", "setup", "monthly"] as const) {
    expect(whatsappMessageForSource("es", key, source)).toBe(whatsappMessage("es", key));
  }
  expect(whatsappMessageForSource("es", "hero", "google")).toBe(whatsappMessage("es", "hero"));
  expect(whatsappMessageForSource("es", "hero")).toBe(whatsappMessage("es", "hero"));
});

test("english back link says consulting, not advisories", () => {
  expect(asesoriasUi.en.backToList).toBe("all consulting");
  expect(asesoriasUi.en.backToList.toLowerCase()).not.toContain("advisories");
  expect(asesoriasUi.es.backToList).toBe("todas las asesorías");
});
