import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMaterial } from "@/lib/material/registry";
import { materialGate } from "@/lib/material/session";

export const dynamic = "force-dynamic";

const robots = { index: false, follow: false } as const;

function readSlide(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = Number(raw);
  if (!Number.isInteger(parsed)) return 1;
  return parsed;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  if ((await materialGate()) !== "open") return { title: "Material", robots };
  const { slug } = await params;
  const material = getMaterial(slug);
  return { title: material?.title ?? "Material", robots };
}

export default async function MaterialSlugPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if ((await materialGate()) !== "open") return null;
  const { slug } = await params;
  const material = getMaterial(slug);
  if (!material) notFound();
  const query = await searchParams;
  const Component = material.component;
  return <Component initialSlide={readSlide(query.slide)} />;
}
