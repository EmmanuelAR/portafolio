"use client";

import Link from "next/link";
import { useLinkWithLang } from "@/lib/i18n";
import { BRAND } from "@/lib/content";
import { FaceLive, MarkCount } from "./brand/FaceLive";
import HeaderBar from "./HeaderBar";

/**
 * Chrome for asesorías pages: brand → hub, path links, lang toggle.
 */
export default function SiteChrome() {
  const linkWithLang = useLinkWithLang();

  return (
    <HeaderBar
      brand={
        <Link href={linkWithLang("/")} aria-label={`${BRAND} — home`} className="flex min-h-11 items-center gap-2.5">
          <FaceLive priority />
          <span className="whitespace-nowrap text-[17px] font-medium tracking-brand">{BRAND}</span>
          <MarkCount />
        </Link>
      }
    />
  );
}
