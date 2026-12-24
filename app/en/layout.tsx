import SiteDocument from "@/components/SiteDocument";
import { rootMetadata, siteViewport } from "@/lib/pageMetadata";

export const metadata = rootMetadata("en");
export const viewport = siteViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}
