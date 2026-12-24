import type { Lang } from "./i18n";

export interface HubDoor {
  /** What the visitor would say about themselves. */
  intent: string;
  detail: string;
  href: "/asesorias" | "/portafolio";
}

export const hubCopy: Record<
  Lang,
  {
    name: string;
    lead: string;
    photoAlt: string;
    doors: HubDoor[];
    proofLabel: string;
    proof: Array<{ value: string; text: string }>;
  }
> = {
  en: {
    name: "emmanuel agüero",
    lead: "i build products and ==automate businesses== in Costa Rica.",
    photoAlt: "Emmanuel Agüero talking next to a laptop",
    doors: [
      {
        intent: "i have a business.",
        detail: "i want to stop answering the same thing all day.",
        href: "/asesorias",
      },
      {
        intent: "i want to see your work.",
        detail: "Cavos, Studio Framezz, and a fintech's onboarding.",
        href: "/portafolio",
      },
    ],
    proofLabel: "Track record",
    proof: [
      { value: "~$95M", text: "a month goes through the onboarding i run at Snap Finance" },
      { value: "$25K", text: "pre-seed for Cavos" },
      { value: "40K+", text: "race photos indexed by Studio Framezz" },
    ],
  },
  es: {
    name: "emmanuel agüero",
    lead: "construyo productos y ==automatizo negocios== en Costa Rica.",
    photoAlt: "Emmanuel Agüero conversando junto a una laptop",
    doors: [
      {
        intent: "tengo un negocio.",
        detail: "quiero dejar de contestar lo mismo todo el día.",
        href: "/asesorias",
      },
      {
        intent: "quiero ver tu trabajo.",
        detail: "Cavos, Studio Framezz y el onboarding de una fintech.",
        href: "/portafolio",
      },
    ],
    proofLabel: "Trayectoria",
    proof: [
      { value: "~$95M", text: "al mes pasan por el onboarding que llevo en Snap Finance" },
      { value: "$25K", text: "de pre-seed para Cavos" },
      { value: "40K+", text: "fotos de carreras indexadas en Studio Framezz" },
    ],
  },
};
