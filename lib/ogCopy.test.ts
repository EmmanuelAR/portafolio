import { landingOgLines, ogCard } from "./ogCopy";

test("home open graph copy is spanish by default and english on lang=en", () => {
  expect(ogCard("home", "es").lines.map((line) => line.text)).toEqual([
    "hola. soy emmanuel.",
    "construyo productos.",
  ]);
  expect(ogCard("home", "en").lines.map((line) => line.text)).toEqual([
    "hi. i'm emmanuel.",
    "i build products.",
  ]);
  expect(ogCard("home", "es").lines[1].highlight).toBe("productos.");
  expect(ogCard("home", "en").lines[1].highlight).toBe("products.");
});

test("asesorias and portfolio cards switch language and avoid brand bans", () => {
  const catalog = ogCard("asesorias", "en");
  expect(catalog.lines.map((line) => line.text).join(" ")).toMatch(/employee/i);
  expect(catalog.footer.toLowerCase()).toContain("consulting");
  expect(catalog.footer.toLowerCase()).not.toContain("advisories");

  const portfolio = ogCard("portafolio", "es");
  expect(portfolio.lines.map((line) => line.text).join(" ")).toContain("fundador");
  expect(portfolio.lines.map((line) => line.text).join(" ").toLowerCase()).not.toContain("founder");
  expect(ogCard("portafolio", "en").lines.map((line) => line.text).join(" ")).toMatch(/software engineer/i);

  for (const kind of ["home", "portafolio", "asesorias"] as const) {
    for (const lang of ["es", "en"] as const) {
      const card = ogCard(kind, lang);
      const blob = JSON.stringify(card).toLowerCase();
      expect(blob).not.toMatch(/spacex|oficial|official|\$\s?\d|usd|₡/);
    }
  }
});

test("landing title wraps inside the card and avoids prices", () => {
  const es = landingOgLines("es");
  expect(es.titleLines).toEqual(["Tu negocio puede", "hacer más, sin que", "vos tengás que", "trabajar más."]);
  expect(es.tagline).toBe("IA para tu negocio");
  expect(es.titleLines.every((line) => line.length <= 22)).toBe(true);

  const en = landingOgLines("en");
  expect(en.titleLines).toEqual(["Your business can", "do more, without", "you having to", "work more."]);
  expect(en.tagline.toLowerCase()).not.toContain("asesoría");
  expect(en.titleLines.every((line) => line.length <= 22)).toBe(true);
  expect(es.footer).toBe("consultoría de ia · costa rica");
  expect(en.footer).toBe("ai consulting · costa rica");
  expect(JSON.stringify({ es, en }).toLowerCase()).not.toMatch(/spacex|oficial|official|\$\s?\d|₡|colones|desde\s*\d/);
});
