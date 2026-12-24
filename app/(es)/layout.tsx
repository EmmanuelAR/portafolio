import SiteDocument from "@/components/SiteDocument";
import { rootMetadata, siteViewport } from "@/lib/pageMetadata";

export const metadata = rootMetadata("es");
export const viewport = siteViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="es">{children}</SiteDocument>;
}
