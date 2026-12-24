import { content, NAME, BRAND, SOCIALS } from "./content";
import { hubCopy } from "./hub";

test("content has both languages with matching structure", () => {
  expect(NAME).toContain("Emmanuel");
  expect(BRAND).toBe("Emmanuel Agüero Rojas");
  expect(SOCIALS.map((s) => s.label)).toEqual(["github", "linkedin", "x", "instagram"]);
  const shape = (value: unknown): unknown =>
    Array.isArray(value)
      ? value.map(shape)
      : value && typeof value === "object"
        ? Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]))
        : typeof value;
  expect(shape(content.en)).toEqual(shape(content.es));
  expect(content.es.work.cases.map((item) => item.id)).toEqual(["snap", "cavos", "framezz"]);
});

test("the same figure reads the same everywhere, and unapproved ones stay out", () => {
  for (const lang of ["en", "es"] as const) {
    const all = JSON.stringify(content[lang]) + JSON.stringify(hubCopy[lang]);
    expect(all.match(/\$\d+M/gi)?.every((hit) => hit === "$95M")).toBe(true);
    expect(all.match(/\$25K/gi)?.every((hit) => hit === "$25K")).toBe(true);
    expect(all).toContain("40K+");
    expect(all).not.toMatch(/70 ?%/);
    expect(all).not.toMatch(/SpaceX(?!SI)|oficial|official/);
  }
});

test("brand voice: hero copy is lowercase and founder-first", () => {
  for (const lang of ["en", "es"] as const) {
    const h = content[lang].hero;
    expect(h.greeting).toBe(h.greeting.toLowerCase());
    expect(h.headline).toMatch(/==.+==/);
    expect(JSON.stringify(content[lang])).not.toMatch(/full-time/i);
  }
});

test("spanish github streak uses singular día for 1", () => {
  expect(content.es.github.streak(1)).toBe("racha de 1 día");
  expect(content.es.github.streak(2)).toBe("racha de 2 días");
  expect(content.es.github.streak(12)).toBe("racha de 12 días");
});
