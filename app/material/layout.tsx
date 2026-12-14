import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import MaterialChrome from "@/components/material/MaterialChrome";
import PasswordGate from "@/components/material/PasswordGate";
import { materialGate } from "@/lib/material/session";

const interTight = Inter_Tight({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Material",
  description: "Material",
  robots: { index: false, follow: false },
  // Replaces the home canonical and hreflang inherited from the root layout.
  // A noindex page should not declare either.
  alternates: { canonical: null, languages: {} },
  openGraph: { title: "Material", description: "Material" },
  twitter: { card: "summary", title: "Material", description: "Material" },
};

function Unavailable() {
  return (
    <main className="shell flex flex-1 flex-col justify-center pt-28 pb-16">
      <p className="text-title font-medium tracking-tight-brand">No disponible</p>
    </main>
  );
}

export default async function MaterialLayout({ children }: { children: React.ReactNode }) {
  const gate = await materialGate();

  if (gate === "unavailable") {
    return (
      <MaterialChrome>
        <Unavailable />
      </MaterialChrome>
    );
  }

  if (gate === "locked") {
    return (
      <MaterialChrome>
        <PasswordGate />
      </MaterialChrome>
    );
  }

  return (
    <div className={`${interTight.className} min-h-dvh bg-white text-[#14151D] antialiased`}>
      {children}
    </div>
  );
}
