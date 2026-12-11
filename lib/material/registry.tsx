import type { ComponentType } from "react";
import PresentacionDeck from "@/components/material/PresentacionDeck";

export type MaterialViewProps = {
  initialSlide?: number;
};

export type MaterialEntry = {
  slug: string;
  title: string;
  description: string;
  component: ComponentType<MaterialViewProps>;
};

/**
 * Private materials listed at /material after the shared password check.
 * Add an entry here (slug, title, description, component). The dynamic
 * route renders it; any other slug 404s only once the visitor is signed in.
 */
export const materials: readonly MaterialEntry[] = [
  {
    slug: "presentacion",
    title: "El empleado que no se cansa",
    description: "Lo que necesita saber antes de empezar",
    component: PresentacionDeck,
  },
];

export function getMaterial(slug: string): MaterialEntry | undefined {
  return materials.find((material) => material.slug === slug);
}
