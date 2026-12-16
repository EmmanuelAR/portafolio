"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang, useLinkWithLang } from "@/lib/i18n";
import { content, BRAND } from "@/lib/content";
import { FaceLive } from "./brand/FaceLive";
import HeaderLinks, { headerLinksActiveId } from "./HeaderLinks";
import LanguageSwitch from "./LanguageSwitch";
import NavPillGroup from "./NavPillGroup";

function openCv() {
  window.dispatchEvent(new CustomEvent("open-cv"));
}

export default function Nav() {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const pathname = usePathname();
  const c = content[lang];
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [floating, setFloating] = useState(false);
  const activePath = headerLinksActiveId(pathname);

  useEffect(() => {
    const onScroll = () => setFloating(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const link =
    "link-grow relative z-[1] inline-flex min-h-11 items-center rounded-full px-3 text-sm text-ink/70 transition-colors hover:text-ink";

  return (
    <nav
      ref={root}
      className={`group/nav site-nav fixed inset-x-0 top-0 z-40 ${floating && !open ? "is-floating" : "bg-paper"} ${open ? "is-open bottom-0 flex flex-col bg-paper" : ""}`}
    >
      <div className="site-nav-inner shell flex items-center justify-between pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <Link
          href={linkWithLang("/")}
          aria-label={`${BRAND} — home`}
          className="flex min-h-11 min-w-0 items-center gap-2.5"
          onClick={close}
        >
          <FaceLive priority />
          <span className="truncate text-[17px] font-medium tracking-brand">{BRAND}</span>
        </Link>

        <div className="flex shrink-0 items-center gap-1 sm:gap-6">
          <div className="hidden items-center gap-6 sm:flex">
            <NavPillGroup activeId={activePath} className="flex items-center gap-1">
              <a href="#about" data-pill-id="about" className={link} onClick={close}>
                {c.nav.about}
              </a>
              <a href="#work" data-pill-id="work" className={link} onClick={close}>
                {c.nav.work}
              </a>
              <a href="#talk" data-pill-id="talk" className={link} onClick={close}>
                {c.nav.talk}
              </a>
              <HeaderLinks onClick={close} />
              <button
                type="button"
                data-pill-id="cv"
                onClick={() => {
                  close();
                  openCv();
                }}
                className={`${link} cursor-pointer`}
              >
                {c.nav.cv}
              </button>
            </NavPillGroup>
          </div>
          <LanguageSwitch />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center sm:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? c.nav.close : c.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? c.nav.close : c.nav.menu}</span>
            <span aria-hidden className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 block h-px w-4 bg-ink transition-transform duration-200 ${open ? "top-1.5 rotate-45" : "top-0.5"}`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-px w-4 bg-ink transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute left-0 block h-px w-4 bg-ink transition-transform duration-200 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="nav-drawer flex min-h-0 flex-1 flex-col border-t border-ink/10 bg-paper sm:hidden"
      >
        <div className="shell flex flex-1 flex-col justify-center gap-1 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4">
          <a
            href="#about"
            className="nav-drawer-link flex min-h-14 items-center text-3xl font-medium tracking-tight-brand"
            onClick={close}
          >
            {c.nav.about}
          </a>
          <a
            href="#work"
            className="nav-drawer-link flex min-h-14 items-center text-3xl font-medium tracking-tight-brand"
            onClick={close}
          >
            {c.nav.work}
          </a>
          <a
            href="#talk"
            className="nav-drawer-link flex min-h-14 items-center text-3xl font-medium tracking-tight-brand"
            onClick={close}
          >
            {c.nav.talk}
          </a>
          <HeaderLinks variant="drawer" onClick={close} />
          <button
            type="button"
            onClick={() => {
              close();
              openCv();
            }}
            className="nav-drawer-link flex min-h-14 items-center text-left text-3xl font-medium tracking-tight-brand"
          >
            {c.nav.cv}
          </button>
        </div>
      </div>
    </nav>
  );
}
