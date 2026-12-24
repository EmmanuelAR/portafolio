import sitemap from "@/app/sitemap";
import { asesoriasIndexMeta } from "./advisoryRouting";
import { getAdvisories } from "./asesorias";
import { hubMeta, localizedPageMeta, pageAlternates, pageUrl, personJsonLd, portafolioMeta } from "./meta";
import { SITE_URL } from "./site";

test("titles fit a result, differ from each other, and stay in their language", () => {
  for (const lang of ["es", "en"] as const) {
    const metas = [hubMeta[lang], portafolioMeta[lang], asesoriasIndexMeta(getAdvisories(), lang)];
    expect(new Set(metas.map((meta) => meta.title)).size).toBe(3);
    for (const meta of metas) {
      expect(meta.title.length, meta.title).toBeLessThanOrEqual(65);
      expect(meta.description.length, meta.description).toBeLessThanOrEqual(160);
      expect(`${meta.title} ${meta.description}`).not.toMatch(/spacex|advisor/i);
    }
  }
  expect(hubMeta.es.title.toLowerCase()).not.toContain("founder");
});

test("home canonical, hreflang, and sitemap use the same url without a trailing slash", () => {
  expect(pageUrl("/", "es")).toBe(`${SITE_URL}`);
  expect(pageUrl("/", "en")).toBe(`${SITE_URL}/?lang=en`);
  expect(pageUrl("/portafolio", "en")).toBe(`${SITE_URL}/portafolio?lang=en`);

  const es = pageAlternates("/", "es");
  const en = pageAlternates("/", "en");
  expect(es?.canonical).toBe(`${SITE_URL}`);
  expect(en?.canonical).toBe(`${SITE_URL}/?lang=en`);
  expect(es?.languages).toMatchObject({
    es: `${SITE_URL}`,
    en: `${SITE_URL}/?lang=en`,
    "x-default": `${SITE_URL}`,
  });
  expect(en?.languages).toEqual(es?.languages);

  const home = sitemap()[0];
  expect(home.url).toBe(`${SITE_URL}`);
  expect(home.alternates?.languages?.es).toBe(`${SITE_URL}`);
  expect(home.alternates?.languages?.en).toBe(`${SITE_URL}/?lang=en`);
});

test("each page points og and twitter images at the language-specific 1200x630 asset", () => {
  const es = localizedPageMeta({
    path: "/portafolio",
    lang: "es",
    title: "t",
    description: "d",
    imageAlt: "emmanuel agüero — fundador e ingeniero de software",
  });
  const en = localizedPageMeta({
    path: "/",
    lang: "en",
    title: "t",
    description: "d",
    imageAlt: "Emmanuel Agüero Rojas — founder & software engineer",
  });
  const landing = localizedPageMeta({
    path: "/asesorias/el-empleado-que-no-se-cansa",
    lang: "en",
    title: "t",
    description: "d",
    imageAlt: "The employee who never gets tired — Emmanuel Agüero Rojas",
  });

  expect(es.openGraph?.images).toEqual([
    {
      url: `${SITE_URL}/portafolio/opengraph-image`,
      width: 1200,
      height: 630,
      alt: "emmanuel agüero — fundador e ingeniero de software",
    },
  ]);
  expect(es.twitter).toMatchObject({
    card: "summary_large_image",
    images: {
      url: `${SITE_URL}/portafolio/opengraph-image`,
      alt: "emmanuel agüero — fundador e ingeniero de software",
      width: 1200,
      height: 630,
    },
  });
  expect(en.openGraph?.url).toBe(`${SITE_URL}/?lang=en`);
  const enImages = en.openGraph?.images;
  expect(enImages).toEqual([
    {
      url: `${SITE_URL}/opengraph-image?lang=en`,
      width: 1200,
      height: 630,
      alt: "Emmanuel Agüero Rojas — founder & software engineer",
    },
  ]);
  expect(landing.openGraph?.images).toEqual([
    {
      url: `${SITE_URL}/asesorias/el-empleado-que-no-se-cansa/opengraph-image?lang=en`,
      width: 1200,
      height: 630,
      alt: "The employee who never gets tired — Emmanuel Agüero Rojas",
    },
  ]);
  expect(landing.twitter).toMatchObject({
    images: {
      url: `${SITE_URL}/asesorias/el-empleado-que-no-se-cansa/opengraph-image?lang=en`,
      alt: "The employee who never gets tired — Emmanuel Agüero Rojas",
    },
  });
});

test("person metadata uses a spanish role when the page is spanish", () => {
  expect(personJsonLd("es")["@id"]).toBe(personJsonLd("en")["@id"]);
  expect(personJsonLd("es").jobTitle).toBe("Fundador e ingeniero de software");
  expect(personJsonLd("es").jobTitle.toLowerCase()).not.toContain("founder");
  expect(personJsonLd("en").jobTitle).toBe("Founder & Software Engineer");
  expect(personJsonLd("es").description).toBe(hubMeta.es.description);
  expect(personJsonLd("en").description).toBe(hubMeta.en.description);
  expect(personJsonLd("es").sameAs).toContain("https://www.instagram.com/ear.dev/");
  expect(personJsonLd("en").sameAs).toContain("https://www.instagram.com/ear.dev/");
  expect(JSON.stringify(personJsonLd("es"))).not.toContain("ear__rae");
  expect(JSON.stringify(personJsonLd("en"))).not.toContain("ear__rae");
});
