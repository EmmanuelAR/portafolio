import AsesoriasIndex from "@/components/asesorias/AsesoriasIndex";
import { getAdvisories } from "@/lib/asesorias";
import { asesoriasMetadata } from "@/lib/pageMetadata";

// Fails the build if this page starts reading the request. Language comes from the route.
export const dynamic = "error";

export const metadata = asesoriasMetadata("es");

export default function AsesoriasPage() {
  return <AsesoriasIndex lang="es" advisories={getAdvisories()} />;
}
