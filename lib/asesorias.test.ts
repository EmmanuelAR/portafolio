import { asesoriasUi, getAdvisory, landingWhatsappMessage, whatsappUrl } from "./asesorias";
import { INSTAGRAM_WHATSAPP, landingCopy, whatsappMessage, whatsappMessageForSource } from "./asesoriaLanding";
import { LINKS } from "./content";
import { publicPriceHit } from "./publicPrice";

const MESSAGE = "Hola Emmanuel, quiero automatizar mi negocio. Tengo un negocio de ___ y mi principal problema es ___.";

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

const BRING_ES =
  "Un ejemplo de tu proceso actual, las herramientas que usás con las cuentas abiertas y el principal problema. Nada de contraseñas.";
const BRING_EN =
  "An example of your current process, the tools you use with the accounts open, and the main problem. No passwords.";
const DURATION_ES =
  "La sesión es de 90 minutos y salís con una primera automatización guiada, si el alcance lo permite. Un Business Setup depende del alcance; te damos el tiempo en el diagnóstico.";
const DURATION_EN =
  "The session is 90 minutes and you leave with a guided first automation, if the scope allows it. A Business Setup depends on the scope; we give you the timing in the diagnosis.";
const PAYMENT_ES =
  "El pago es por SINPE Móvil o transferencia bancaria. Te pasamos los detalles y el diagnóstico por WhatsApp.";
const PAYMENT_EN =
  "Payment is by SINPE Móvil or bank transfer. We send you the details and the diagnosis on WhatsApp.";

test("faq, session scope, and the payment step stay specific and publish no price", () => {
  const es = landingCopy("es");
  const en = landingCopy("en");
  expect(es.faq.find((item) => item.question === "¿Qué tengo que traer?")?.answer).toBe(BRING_ES);
  expect(en.faq.find((item) => item.question === "What should I bring?")?.answer).toBe(BRING_EN);
  expect(JSON.stringify({ es, en })).not.toMatch(/formulario lleno|the form filled/i);
  expect(es.faq).toEqual(
    expect.arrayContaining([
      { question: "¿Puedo contratar solo una sesión?", answer: "Sí. La Business Automation Session se contrata sola." },
      {
        question: "¿Qué pasa después de los 7 días?",
        answer:
          "Podés seguir con el Acompañamiento mensual, o con Business Setup si querés la implementación completa.",
      },
      {
        question: "¿Puedo contratar soporte mensual?",
        answer: "Sí, con el Acompañamiento mensual. Te pasamos el detalle por WhatsApp.",
      },
      { question: "¿Cuánto tarda una implementación?", answer: DURATION_ES },
    ])
  );
  expect(en.faq).toEqual(
    expect.arrayContaining([
      { question: "Can I book just one session?", answer: "Yes. The Business Automation Session is booked on its own." },
      {
        question: "What happens after the 7 days?",
        answer:
          "You can continue with the monthly accompaniment, or with Business Setup if you want the full implementation.",
      },
      {
        question: "Can I get monthly support?",
        answer: "Yes, with the monthly accompaniment. We send you the details on WhatsApp.",
      },
      { question: "How long does an implementation take?", answer: DURATION_EN },
    ])
  );
  expect(es.includes).toContain("Recomendaciones y próximos pasos.");
  expect(en.includes).toContain("Recommendations and next steps.");
  expect(es.sessionNote).toBe("El consumo de API y las licencias de herramientas van aparte.");
  expect(en.sessionNote).toBe("API usage and tool licenses are separate.");
  expect([...es.excludes, es.sessionNote].filter((line) => /licencia/i.test(line))).toEqual([es.sessionNote]);
  expect([...en.excludes, en.sessionNote].filter((line) => /licen[cs]e/i.test(line))).toEqual([en.sessionNote]);
  expect(es.start.find((step) => step.title === "Pago y diagnóstico")?.body).toBe(PAYMENT_ES);
  expect(en.start.find((step) => step.title === "Payment and diagnosis")?.body).toBe(PAYMENT_EN);
  expect(PAYMENT_ES).not.toMatch(/\d/);
  expect(PAYMENT_EN).not.toMatch(/\d/);
  expect(publicPriceHit(JSON.stringify({ es, en }))).toBeNull();
  expect(es.faqTitle).toBe("Preguntas frecuentes");
  expect(es.faq.find((item) => item.question === "¿Qué herramientas usan?")?.answer).toBe(
    "Trabajamos principalmente con Grok Bot y lo conectamos a las apps que ya usás, como WhatsApp, Gmail, Google Drive o tu calendario. Las licencias o suscripciones van aparte."
  );
  expect(es.faq.find((item) => item.question === "¿Sirve para cualquier negocio?")?.answer).toBe(
    "Sirve para negocios que repiten tareas todos los días: responder consultas, agendar, dar seguimiento u ordenar información. En la llamada de 15 minutos te decimos si tiene sentido para el tuyo."
  );
  expect(en.faq.find((item) => item.question === "What tools do you use?")?.answer).toBe(
    "We mainly work with Grok Bot and connect it to the apps you already use, such as WhatsApp, Gmail, Google Drive, or your calendar. Licenses or subscriptions are separate."
  );
  expect(en.faq.find((item) => item.question === "Does it work for any business?")?.answer).toBe(
    "It works for businesses that repeat tasks every day: answering inquiries, scheduling, following up, or organizing information. On the 15-minute call we tell you whether it makes sense for yours."
  );
  expect(es.faq.filter((item) => item.question === "¿Sirve para cualquier negocio?")).toHaveLength(1);
  expect(es.packages.map((pack) => pack.cta)).toEqual([
    "Quiero un diagnóstico",
    "Quiero automatizar mi negocio",
    "Quiero implementarlo completo",
    "Quiero acompañamiento",
  ]);
  expect(es.packages.find((pack) => pack.id === "session")).toMatchObject({
    recommended: true,
    message: "sessionPackage",
  });
  expect(es.recommended).toBe("Recomendado para empezar");
  expect(publicPriceHit(es.packages.map((pack) => pack.forWhom).join(" "))).toBeNull();
  expect(
    publicPriceHit(es.packages.flatMap((pack) => [pack.format, ...pack.includes]).join(" "))
  ).toBeNull();
  expect(es.packagesHint).toContain("Discovery");
});

test("instagram visits change general whatsapp messages and leave package cards alone", () => {
  const source = "instagram";
  for (const key of ["hero", "session", "exploratory", "clinicas", "tiendas", "servicios"] as const) {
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
