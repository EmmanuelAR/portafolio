import { render, screen } from "@testing-library/react";
import Clinicas from "@/app/asesorias/clinicas/page";
import Servicios from "@/app/asesorias/servicios/page";
import Tiendas from "@/app/asesorias/tiendas/page";
import AdvisoryDetail from "@/components/asesorias/AdvisoryDetail";
import { faqPageJsonLd, nicheJsonLd, serviceJsonLd } from "@/lib/advisorySchema";
import { getAdvisory } from "@/lib/asesorias";
import {
  EMMANUEL_PHOTO,
  landingCopy,
  nicheCopy,
  NICHE_IDS,
  whatsappMessage,
  type MessageKey,
} from "@/lib/asesoriaLanding";
import { landingOgLines } from "@/lib/ogCopy";
import { asesoriasPageKeywords } from "@/lib/meta";
import { tuteoHit } from "./voseo";

const MESSAGE_KEYS: MessageKey[] = [
  "hero",
  "discovery",
  "session",
  "sessionPackage",
  "setup",
  "monthly",
  "exploratory",
  "book",
  "clinicas",
  "tiendas",
  "servicios",
];

function spanishBundles(): string {
  const advisory = getAdvisory("el-empleado-que-no-se-cansa")!;
  return JSON.stringify({
    landing: landingCopy("es"),
    niches: Object.fromEntries(NICHE_IDS.map((id) => [id, nicheCopy("es", id)])),
    messages: Object.fromEntries(MESSAGE_KEYS.map((key) => [key, whatsappMessage("es", key)])),
    og: landingOgLines("es"),
    photoAlt: EMMANUEL_PHOTO.alt,
    keywords: asesoriasPageKeywords,
    metaTitle: advisory.es.metaTitle,
    metaDescription: advisory.es.metaDescription,
    disclaimers: advisory.es.disclaimers,
    service: serviceJsonLd(advisory.slug, "es"),
    faq: faqPageJsonLd(advisory.slug, "es"),
    nicheSchema: Object.fromEntries(NICHE_IDS.map((id) => [id, nicheJsonLd(id, "es")])),
  });
}

test("advisory copy, metadata, schema, and whatsapp messages stay in voseo", () => {
  expect(tuteoHit(spanishBundles())).toBeNull();
});

test("the rendered advisory pages do not use tú or usted", async () => {
  window.history.pushState({}, "", "/asesorias");
  const landing = render(<AdvisoryDetail advisory={getAdvisory("el-empleado-que-no-se-cansa")!} lang="es" />);
  expect(screen.getByRole("heading", { level: 2, name: "Quién está detrás" })).toBeInTheDocument();
  expect(tuteoHit(document.body.textContent ?? "")).toBeNull();
  landing.unmount();

  for (const Page of [Clinicas, Tiendas, Servicios]) {
    const view = render(await Page({ searchParams: Promise.resolve({}) }));
    expect(tuteoHit(document.body.textContent ?? "")).toBeNull();
    const schema = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((node) => node.innerHTML)
      .join("\n");
    expect(tuteoHit(schema)).toBeNull();
    view.unmount();
  }
});
