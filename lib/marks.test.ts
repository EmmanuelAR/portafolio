import { INSTAGRAM_WHATSAPP, whatsappMessage } from "./asesoriaLanding";
import { composeCallNotes, composeMailto, composeWhatsapp, visitorWhatsapp, type Mark } from "./marks";

const HERO = whatsappMessage("es", "hero");
const HERO_EN = whatsappMessage("en", "hero");

test("an empty selection returns the hero template unchanged", () => {
  expect(composeWhatsapp({ lang: "es", template: HERO, problems: [] })).toBe(HERO);
  expect(composeWhatsapp({ lang: "en", template: HERO_EN, problems: [] })).toBe(HERO_EN);
});

test("fills the business and problem blanks and leaves the other blank", () => {
  expect(
    composeWhatsapp({
      lang: "es",
      template: HERO,
      business: { label: "clínica dental" },
      problems: [],
    })
  ).toBe(
    "Hola Emmanuel, quiero automatizar mi negocio. Tengo un negocio de clínica dental y mi principal problema es ___."
  );
  expect(
    composeWhatsapp({
      lang: "es",
      template: HERO,
      problems: ["respondo lo mismo por WhatsApp todos los días"],
    })
  ).toBe(
    "Hola Emmanuel, quiero automatizar mi negocio. Tengo un negocio de ___ y mi principal problema es respondo lo mismo por WhatsApp todos los días."
  );
});

test("joins several problems in the page language", () => {
  expect(
    composeWhatsapp({
      lang: "es",
      template: HERO,
      business: { label: "tienda" },
      problems: ["llevo citas, pagos y seguimientos a mano", "pierdo clientes por no responder a tiempo"],
    })
  ).toContain("tienda y mi principal problema es llevo citas, pagos y seguimientos a mano y pierdo clientes");
  expect(
    composeWhatsapp({
      lang: "en",
      template: HERO_EN,
      business: { label: "shop" },
      problems: ["I answer the same things on WhatsApp every day", "I lose customers by not replying in time", "I handle appointments by hand"],
    })
  ).toContain("I answer the same things on WhatsApp every day, I lose customers by not replying in time and I handle appointments by hand");
});

test("instagram visits keep their message and append a sentence only after a mark", () => {
  expect(
    composeWhatsapp({
      lang: "es",
      template: HERO,
      instagramTemplate: INSTAGRAM_WHATSAPP.es,
      problems: [],
    })
  ).toBe(INSTAGRAM_WHATSAPP.es);
  expect(
    composeWhatsapp({
      lang: "es",
      template: HERO,
      instagramTemplate: INSTAGRAM_WHATSAPP.es,
      business: { label: "clínica dental", phrase: "una clínica dental" },
      problems: ["respondo lo mismo por WhatsApp todos los días"],
    })
  ).toBe(
    `${INSTAGRAM_WHATSAPP.es} Mi negocio es una clínica dental. Mi principal problema es respondo lo mismo por WhatsApp todos los días.`
  );
});

test("package messages ignore marks; the hero and instagram general ctas do not", () => {
  const marks: Mark[] = [
    { id: "business-tiendas", label: "tienda", phrase: "una tienda", group: "business" },
    { id: "problem-0", label: "respondo lo mismo por WhatsApp todos los días", group: "problem" },
  ];
  expect(visitorWhatsapp({ lang: "es", key: "discovery", marks })).toBe(whatsappMessage("es", "discovery"));
  expect(visitorWhatsapp({ lang: "es", key: "sessionPackage", marks })).toBe(whatsappMessage("es", "sessionPackage"));
  expect(visitorWhatsapp({ lang: "es", key: "setup", marks })).toBe(whatsappMessage("es", "setup"));
  expect(visitorWhatsapp({ lang: "es", key: "monthly", marks })).toBe(whatsappMessage("es", "monthly"));
  expect(visitorWhatsapp({ lang: "es", key: "hero", marks })).toContain("negocio de tienda");
  expect(visitorWhatsapp({ lang: "es", key: "session", marks })).toBe(whatsappMessage("es", "session"));
  expect(visitorWhatsapp({ lang: "es", key: "hero", utmSource: "instagram", marks })).toContain(INSTAGRAM_WHATSAPP.es);
  expect(visitorWhatsapp({ lang: "es", key: "hero", utmSource: "instagram", marks })).toContain("Mi negocio es una tienda.");
  expect(visitorWhatsapp({ lang: "es", key: "exploratory", utmSource: "instagram", marks: [] })).toBe(INSTAGRAM_WHATSAPP.es);
});

test("call notes and mailto stay empty until something is marked", () => {
  expect(composeCallNotes([], "es")).toBe("");
  expect(composeCallNotes(["cavos", "framezz"], "es")).toBe("Quiero hablar de: cavos, framezz.");
  expect(composeCallNotes(["cavos"], "en")).toBe("I want to talk about: cavos.");
  expect(composeMailto("a@b.co", "", "es")).toBe("mailto:a@b.co");
  expect(composeMailto("a@b.co", "Quiero hablar de: cavos.", "es")).toBe(
    "mailto:a@b.co?subject=Hablemos&body=Quiero%20hablar%20de%3A%20cavos."
  );
});
