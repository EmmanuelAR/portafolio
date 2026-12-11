import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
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
  openGraph: { title: "Material", description: "Material" },
  twitter: { card: "summary", title: "Material", description: "Material" },
};

function Unavailable() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <p className="text-2xl font-medium tracking-tight text-[#14151D]">No disponible</p>
    </main>
  );
}

export default async function MaterialLayout({ children }: { children: React.ReactNode }) {
  const gate = await materialGate();

  return (
    <div className={`${interTight.className} min-h-dvh bg-white text-[#14151D] antialiased`}>
      {gate === "unavailable" ? <Unavailable /> : null}
      {gate === "locked" ? <PasswordGate /> : null}
      {gate === "open" ? children : null}
    </div>
  );
}
