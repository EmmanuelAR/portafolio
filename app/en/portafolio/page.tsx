import Home from "@/components/Home";
import PersonJsonLd from "@/components/PersonJsonLd";
import { getContributions } from "@/lib/github";
import { portafolioMetadata } from "@/lib/pageMetadata";

// Fails the build if this page starts reading the request. Language comes from the route.
export const dynamic = "error";
// GitHub data is cached for a day. Hourly so a failed request does not leave an empty grid until tomorrow.
export const revalidate = 3600;

export const metadata = portafolioMetadata("en");

export default async function PortafolioPage() {
  const contributions = await getContributions("EmmanuelAR");
  return (
    <>
      <PersonJsonLd lang="en" />
      <Home contributions={contributions} lang="en" />
    </>
  );
}
