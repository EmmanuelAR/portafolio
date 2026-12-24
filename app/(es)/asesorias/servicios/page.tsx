import { nicheLandingRedirect } from "@/lib/nichePage";
import type { PageSearchParams } from "@/lib/meta";

export default function Page({ searchParams }: { searchParams: PageSearchParams }) {
  return nicheLandingRedirect("servicios", searchParams);
}
