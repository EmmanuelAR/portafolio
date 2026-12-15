import { render } from "@testing-library/react";
import AdvisoryJsonLd from "@/components/asesorias/AdvisoryJsonLd";
import { faqPageJsonLd, serviceJsonLd } from "./advisorySchema";
import { landingCopy } from "./asesorias";
import { SITE_URL } from "./site";

const SLUG = "el-empleado-que-no-se-cansa";

test("spanish service json-ld stays the detalle summary and has no price", () => {
  const data = serviceJsonLd(SLUG, "es");
  expect(data).toMatchObject({
    "@context": "https://schema.org",
    "@type": "Service",
    name: "El empleado que no se cansa",
    serviceType: "Asesoría de automatización con inteligencia artificial",
    description:
      "Asesoría para emprendedores: diagnóstico previo de los pain points y de lo que se puede optimizar con Grok Bot, sesión personalizada con las horas que se necesiten para explicar la herramienta, dar un norte y crear la base de cada bot, y soporte de Emmanuel de por vida.",
    url: `${SITE_URL}/asesorias`,
  });
  expect(JSON.stringify(data)).not.toMatch(/offers|price|USD|₡|\$\s?\d/i);
});

test("service url follows the public path for one service and for several", () => {
  expect(serviceJsonLd(SLUG, "es", [{ slug: SLUG }])?.url).toBe(`${SITE_URL}/asesorias`);
  expect(serviceJsonLd(SLUG, "en", [{ slug: SLUG }])?.url).toBe(`${SITE_URL}/asesorias?lang=en`);
  expect(serviceJsonLd(SLUG, "es", [{ slug: SLUG }, { slug: "otra" }])?.url).toBe(
    `${SITE_URL}/asesorias/${SLUG}`
  );
  expect(serviceJsonLd(SLUG, "en", [{ slug: SLUG }, { slug: "otra" }])?.url).toBe(
    `${SITE_URL}/asesorias/${SLUG}?lang=en`
  );
});

test("english service json-ld is the english session and url", () => {
  expect(serviceJsonLd(SLUG, "en")).toMatchObject({
    "@type": "Service",
    name: "The employee who never gets tired",
    serviceType: "AI automation advisory",
    description:
      "Advisory for entrepreneurs: a prior diagnosis of the pain points and what can be optimized with Grok Bot, a tailored session for as many hours as it takes to explain the tool, set a direction, and build the base of each bot, and lifetime support from Emmanuel.",
    url: `${SITE_URL}/asesorias?lang=en`,
  });
  expect(JSON.stringify(serviceJsonLd(SLUG, "en"))).not.toMatch(/offers|priceCurrency|\$\s?\d/);
});

test("faq page json-ld copies the visible questions for each language", () => {
  for (const lang of ["es", "en"] as const) {
    const data = faqPageJsonLd(SLUG, lang);
    expect(data).toMatchObject({
      "@context": "https://schema.org",
      "@type": "FAQPage",
    });
    expect(data?.mainEntity).toHaveLength(3);
    expect(data?.mainEntity).toEqual(
      landingCopy[lang].faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      }))
    );
  }
  expect(faqPageJsonLd("otra", "es")).toBeNull();
});

test("landing scripts embed parseable json-ld for the active language", () => {
  const view = render(<AdvisoryJsonLd slug={SLUG} lang="en" />);
  const scripts = view.container.querySelectorAll('script[type="application/ld+json"]');
  expect(scripts).toHaveLength(2);
  const parsed = [...scripts].map((node) => JSON.parse(node.innerHTML));
  expect(parsed.map((block) => block["@type"])).toEqual(["Service", "FAQPage"]);
  expect(parsed[0].name).toBe("The employee who never gets tired");
  expect(parsed[1].mainEntity).toHaveLength(3);
  expect(parsed[1].mainEntity[2].name).toBe("Is the Grok Bot subscription included?");
  expect(parsed[1].mainEntity[2].acceptedAnswer.text).toBe(
    "No, it's paid separately, directly to the tool."
  );
  view.unmount();

  const es = render(<AdvisoryJsonLd slug={SLUG} lang="es" />);
  const esBlocks = [...es.container.querySelectorAll('script[type="application/ld+json"]')].map(
    (node) => JSON.parse(node.innerHTML)
  );
  expect(esBlocks[0].name).toBe("El empleado que no se cansa");
  expect(esBlocks[0].url).toBe(`${SITE_URL}/asesorias`);
  expect(esBlocks[1].mainEntity[1].acceptedAnswer.text).toBe(
    "Tu computadora y una cuenta de Grok Bot. Si no la tenés, te ayudo a crearla antes de la sesión."
  );
});
