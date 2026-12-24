"use client";

import Link from "next/link";
import { content, NAME } from "@/lib/content";
import { useLang, useLinkWithLang } from "@/lib/i18n";

const LINK =
  "inline-flex min-h-11 items-center underline decoration-from-font underline-offset-4 transition-colors";

/** The one footer of the site: notes when the page needs them, who, and where to go next. */
export default function Footer({
  tone = "paper",
  notes = [],
  whatsapp,
  material = false,
}: {
  tone?: "paper" | "ink";
  notes?: string[];
  whatsapp?: { href: string; onClick: () => void };
  /** Material is for people who already have the password; search engines skip it. */
  material?: boolean;
}) {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const c = content[lang];
  const ink = tone === "ink";
  const line = ink ? "border-ink-2" : "border-line";
  const link = `${LINK} ${ink ? "hover:text-paper" : "hover:text-ink"}`;

  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className={`text-sm text-ink-2 ${ink ? "band-ink" : `border-t ${line}`}`}>
      <div className="shell pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        {notes.length > 0 && (
          <ul className={`max-w-[75ch] space-y-2 border-t py-8 leading-normal ${line}`}>
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        )}
        <div
          className={`flex flex-col gap-2 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${notes.length > 0 ? `border-t ${line}` : ""}`}
        >
          <p>
            © {new Date().getFullYear()} {NAME}. {c.footer.place}
          </p>
          <nav aria-label={c.footer.label} className="flex flex-wrap items-center gap-x-5">
            <Link href={linkWithLang("/asesorias")} className={link}>
              <span className="inline-block first-letter:uppercase">{c.nav.asesorias}</span>
            </Link>
            <Link href={linkWithLang("/portafolio")} className={link}>
              <span className="inline-block first-letter:uppercase">{c.nav.portafolio}</span>
            </Link>
            {material && (
              <Link href="/material" rel="nofollow" className={link}>
                Material
              </Link>
            )}
            {whatsapp && (
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
                onClick={whatsapp.onClick}
              >
                WhatsApp
              </a>
            )}
            <button type="button" className={`${link} cursor-pointer`} onClick={toTop}>
              {c.footer.top}
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
