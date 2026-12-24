import Hub from "@/components/Hub";
import PersonJsonLd from "@/components/PersonJsonLd";
import { homeMetadata } from "@/lib/pageMetadata";

// Fails the build if this page starts reading the request. Language comes from the route.
export const dynamic = "error";

export const metadata = homeMetadata("es");

export default function HomePage() {
  return (
    <>
      <PersonJsonLd lang="es" />
      <Hub lang="es" />
    </>
  );
}
