"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BRAND, content } from "@/lib/content";
import { useLang, useLinkWithLang } from "@/lib/i18n";
import { BrandName } from "./brand/BrandName";
import { FaceLive } from "./brand/FaceLive";
import HeaderLinks, { headerLinksActiveId } from "./HeaderLinks";
import LanguageSwitch from "./LanguageSwitch";
import NavPillGroup from "./NavPillGroup";

const BAR_LINK =
  "link-grow relative z-[1] inline-flex min-h-11 items-center rounded-full px-3 text-sm text-ink-2 transition-colors hover:text-ink";
const DRAWER_LINK =
  "nav-drawer-link flex min-h-14 items-center text-left text-3xl font-semibold tracking-tight-brand";

/**
 * The one header of the site. `sections` adds in-page anchors before the route
 * links, `onCv` adds the CV button after them. Both make the bar wider, so it
 * collapses to the menu button later.
 */
export default function SiteHeader({
  home = false,
  sections = [],
  onCv,
}: {
  /** On the hub the brand is the current page, so it is not a link. */
  home?: boolean;
  sections?: ReadonlyArray<{ id: string; label: string }>;
  onCv?: () => void;
}) {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const activePath = headerLinksActiveId(usePathname());
  const c = content[lang];
  const [open, setOpen] = useState(false);
  const [floating, setFloating] = useState(false);
  const wide = sections.length > 0;
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setFloating(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    // The open menu covers the page, so keyboard focus stays in the header.
    const page = document.querySelectorAll("main, footer");
    page.forEach((node) => node.setAttribute("inert", ""));
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      page.forEach((node) => node.removeAttribute("inert"));
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const brand = (
    <>
      <FaceLive priority />
      <BrandName />
    </>
  );
  const bar = "h-px w-4 bg-ink absolute left-0 block duration-200";

  const links = (variant: "bar" | "drawer") => {
    const className = variant === "bar" ? BAR_LINK : DRAWER_LINK;
    return (
      <>
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            data-pill-id={variant === "bar" ? section.id : undefined}
            className={className}
            onClick={close}
          >
            {section.label}
          </a>
        ))}
        <HeaderLinks variant={variant} onClick={close} />
        {onCv && (
          <button
            type="button"
            data-pill-id={variant === "bar" ? "cv" : undefined}
            className={`${className} cursor-pointer`}
            onClick={() => {
              close();
              // The drawer hides with its button, so the dialog returns focus to the menu.
              if (variant === "drawer") menuButton.current?.focus();
              onCv();
            }}
          >
            {c.nav.cv}
          </button>
        )}
      </>
    );
  };

  return (
    <header
      className={`site-nav fixed inset-x-0 top-0 z-40 ${wide ? "site-nav-wide" : ""} ${floating && !open ? "is-floating" : "bg-paper"} ${open ? "is-open bottom-0 flex flex-col" : ""}`}
    >
      <a
        href="#contenido"
        className="sr-only z-10 rounded-control bg-paper focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:px-4 focus:py-3"
      >
        {c.nav.skip}
      </a>
      <div className="site-nav-inner shell flex items-center justify-between pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        {home ? (
          <span className="flex min-h-11 min-w-0 items-center gap-2.5">{brand}</span>
        ) : (
          <Link
            href={linkWithLang("/")}
            aria-label={`${BRAND} — ${c.nav.home}`}
            className="flex min-h-11 min-w-0 items-center gap-2.5"
            onClick={close}
          >
            {brand}
          </Link>
        )}

        <div className="flex shrink-0 items-center gap-1 sm:gap-6">
          <nav
            aria-label={c.nav.main}
            className={`hidden items-center ${wide ? "lg:flex" : "sm:flex"}`}
          >
            <NavPillGroup activeId={activePath} className="flex items-center gap-1">
              {links("bar")}
            </NavPillGroup>
          </nav>
          <LanguageSwitch />
          <button
            ref={menuButton}
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center ${wide ? "lg:hidden" : "sm:hidden"}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? c.nav.close : c.nav.menu}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden className="relative block h-3.5 w-4">
              <span className={`${bar} transition-transform ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
              <span className={`${bar} top-1.5 transition-opacity ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`${bar} transition-transform ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label={c.nav.main}
        hidden={!open}
        className={`nav-drawer flex min-h-0 flex-1 flex-col overflow-y-auto border-t border-line bg-paper ${wide ? "lg:hidden" : "sm:hidden"}`}
      >
        <div className="shell flex flex-1 flex-col justify-center gap-1 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4">
          {links("drawer")}
        </div>
      </nav>
    </header>
  );
}
