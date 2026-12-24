"use client";

import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import { LanguageProvider } from "@/lib/i18n";

export default function MaterialChrome({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <div className="flex min-h-dvh flex-col bg-paper font-sans text-ink">
        <SiteHeader />
        {children}
        <Footer />
      </div>
    </LanguageProvider>
  );
}
