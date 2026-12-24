import type { Metadata } from "next";
import { Face } from "@/components/brand/Face";
import SiteDocument from "@/components/SiteDocument";
import { siteViewport } from "@/lib/pageMetadata";

export const metadata: Metadata = { title: "Esta página no existe · Emmanuel Agüero" };
export const viewport = siteViewport;

/** Unknown URLs. Each language has its own root layout, so this page brings the document itself. */
export default function GlobalNotFound() {
  return (
    <SiteDocument lang="es">
      <main className="shell flex min-h-dvh flex-col justify-end pb-16 pt-28">
        <Face expression="serious" priority />
        <h1 className="mt-6 max-w-[12ch] text-display font-semibold text-balance">
          esta página no existe.
        </h1>
        {/* Full navigation so the marker view transition can run. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="btn btn-primary mt-10 w-fit">
          volver al inicio
        </a>
      </main>
    </SiteDocument>
  );
}
