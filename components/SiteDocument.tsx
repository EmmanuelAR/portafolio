import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { Analytics } from "@vercel/analytics/next";
import MetaPixel from "@/app/meta-pixel";
import MetaPixelPageViews from "@/components/MetaPixelPageViews";
import type { Lang } from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jbmono",
  display: "swap",
});

/** The HTML document. Each language has its own root layout, so `lang` is known at build time. */
export default function SiteDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- this renders the root layout */}
      <head>
        {/* Before first paint: flag JS availability (reveal styles only apply when
            GSAP can run) and whether the brand intro should play this session. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var h=document.documentElement;h.classList.add('js');try{if(!sessionStorage.getItem('ear-intro-seen'))h.classList.add('intro')}catch(e){}})()",
          }}
        />
      </head>
      <body className="font-sans bg-paper text-ink antialiased">
        {children}
        <MetaPixel />
        <MetaPixelPageViews />
        <Analytics />
      </body>
    </html>
  );
}
