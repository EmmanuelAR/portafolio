import type { Metadata } from "next";
import { NichePage, nicheMetadata } from "@/lib/nichePage";
import type { PageSearchParams } from "@/lib/meta";

export function generateMetadata({ searchParams }: { searchParams: PageSearchParams }): Promise<Metadata> {
  return nicheMetadata("servicios", searchParams);
}

export default async function Page({ searchParams }: { searchParams: PageSearchParams }) {
  return NichePage({ id: "servicios", searchParams });
}