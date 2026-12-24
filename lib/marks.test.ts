import { HERO_MESSAGE, INSTAGRAM_WHATSAPP, whatsappMessage } from "./asesoriaLanding";
import { composeCallNotes, composeMailto, marksSentence, visitorWhatsapp, type Mark } from "./marks";

const SHOP: Mark = { id: "business-tiendas", label: "tienda", phrase: "una tienda", group: "business" };
const REPEAT: Mark = { id: "problem-0", label: "respondo lo mismo por WhatsApp todos los días", group: "problem" };
const LATE: Mark = { id: "problem-1", label: "pierdo clientes por no responder a tiempo", group: "problem" };

const SHOP_EN: Mark = { ...SHOP, label: "shop", phrase: "a shop" };
const REPEAT_EN: Mark = { ...REPEAT, label: "I answer the same things on WhatsApp every day" };
const LATE_EN: Mark = { ...LATE, label: "I lose customers by not replying in time" };
const HAND_EN: Mark = { id: "problem-2", label: "I handle appointments by hand", group: "problem" };

test("no message ships a blank for the visitor to fill", () => {
  for (const lang of ["es", "en"] as const) {
    for (const key of ["hero", "session", "exploratory", "discovery", "sessionPackage", "setup", "monthly"] as const) {
      expect(visitorWhatsapp({ lang, key, marks: [] })).toBe(whatsappMessage(lang, key));
      expect(whatsappMessage(lang, key)).not.toContain("___");
    }
  }
});

test("marks read as one natural sentence in the page language", () => {
  expect(marksSentence("es", [])).toBe("");
  expect(marksSentence("es", [SHOP])).toBe("Tengo una tienda.");
  expect(marksSentence("es", [REPEAT])).toBe(
    "Mi principal problema es que respondo lo mismo por WhatsApp todos los días."
  );
  expect(marksSentence("es", [SHOP, REPEAT, LATE])).toBe(
    "Tengo una tienda y mis principales problemas son que respondo lo mismo por WhatsApp todos los días y que pierdo clientes por no responder a tiempo."
  );
  expect(marksSentence("en", [SHOP_EN, REPEAT_EN])).toBe(
    "I have a shop and my main problem is that I answer the same things on WhatsApp every day."
  );
  expect(marksSentence("en", [REPEAT_EN, LATE_EN, HAND_EN])).toBe(
    "My main problems are that I answer the same things on WhatsApp every day, that I lose customers by not replying in time and that I handle appointments by hand."
  );
});

test("the hero keeps its question last and the call message appends the marks", () => {
  expect(visitorWhatsapp({ lang: "es", key: "hero", marks: [SHOP, REPEAT] })).toBe(
    `${HERO_MESSAGE.es.opening} Tengo una tienda y mi principal problema es que respondo lo mismo por WhatsApp todos los días. ${HERO_MESSAGE.es.ask}`
  );
  expect(visitorWhatsapp({ lang: "es", key: "exploratory", marks: [SHOP] })).toBe(
    `${whatsappMessage("es", "exploratory")} Tengo una tienda.`
  );
});

test("instagram visits keep their message and append a sentence only after a mark", () => {
  const visit = { lang: "es", utmSource: "instagram" } as const;
  for (const key of ["hero", "session", "exploratory"] as const) {
    expect(visitorWhatsapp({ ...visit, key, marks: [] })).toBe(INSTAGRAM_WHATSAPP.es);
    expect(visitorWhatsapp({ ...visit, key, marks: [SHOP, REPEAT] })).toBe(
      `${INSTAGRAM_WHATSAPP.es} ${marksSentence("es", [SHOP, REPEAT])}`
    );
  }
});

test("package messages ignore marks, with or without an instagram visit", () => {
  for (const key of ["discovery", "sessionPackage", "setup", "monthly"] as const) {
    for (const utmSource of [null, "instagram"]) {
      expect(visitorWhatsapp({ lang: "es", key, utmSource, marks: [SHOP, REPEAT] })).toBe(
        whatsappMessage("es", key)
      );
    }
  }
  expect(visitorWhatsapp({ lang: "es", key: "session", marks: [SHOP] })).toBe(whatsappMessage("es", "session"));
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
