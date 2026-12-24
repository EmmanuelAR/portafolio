import { render, screen } from "@testing-library/react";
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
import { content } from "@/lib/content";
import { hubCopy } from "@/lib/hub";
import { tuteoHit } from "./voseo";

const MESSAGE_KEYS: MessageKey[] = [
  "hero",
  "discovery",
  "session",
  "sessionPackage",
  "setup",
  "monthly",
  "exploratory",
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

test("portfolio and hub copy stay in voseo", () => {
  expect(tuteoHit(JSON.stringify(content.es))).toBeNull();
  expect(tuteoHit(JSON.stringify(hubCopy.es))).toBeNull();
});

test("the rendered advisory landing does not use tú or usted", () => {
  window.history.pushState({}, "", "/asesorias");
  render(<AdvisoryDetail advisory={getAdvisory("el-empleado-que-no-se-cansa")!} lang="es" />);
  expect(screen.getByRole("heading", { level: 2, name: "Quién está detrás" })).toBeInTheDocument();
  expect(tuteoHit(document.body.textContent ?? "")).toBeNull();
  for (const id of NICHE_IDS) {
    expect(tuteoHit(JSON.stringify(nicheCopy("es", id)))).toBeNull();
    expect(tuteoHit(JSON.stringify(nicheJsonLd(id, "es")))).toBeNull();
  }
});
