"use client";

import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import SiteChrome from "@/components/SiteChrome";
import { LanguageProvider } from "@/lib/i18n";

export default function MaterialChrome({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <div className="flex min-h-dvh flex-col bg-paper font-sans text-ink">
        <SiteChrome />
        {children}
        <Footer />
      </div>
    </LanguageProvider>
  );
}
