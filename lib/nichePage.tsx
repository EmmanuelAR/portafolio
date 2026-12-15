import { redirect } from "next/navigation";
import { searchFromRecord } from "@/lib/advisoryRouting";
import { type NicheId } from "@/lib/asesoriaLanding";
import { langFromSearchParams, type PageSearchParams } from "@/lib/meta";

/** Send old niche URLs to the single asesorías landing with that demo selected. */
export async function nicheLandingRedirect(
  id: NicheId,
  searchParams: PageSearchParams
): Promise<never> {
  const resolved = await searchParams;
  const lang = langFromSearchParams(resolved);
  const params = new URLSearchParams(searchFromRecord(resolved).replace(/^\?/, ""));
  params.set("demo", id);
  if (lang === "en") params.set("lang", "en");
  else params.delete("lang");
  redirect(`/asesorias?${params.toString()}`);
}
