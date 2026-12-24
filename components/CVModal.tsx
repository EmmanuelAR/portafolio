"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { content, LINKS } from "@/lib/content";

/**
 * Native `<dialog>`: the browser keeps focus inside, closes on Escape and gives
 * focus back to whatever opened it.
 */
export default function CVModal() {
  const { lang } = useLang();
  const c = content[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      if (dialog.current?.open) return;
      dialog.current?.showModal();
      setOpen(true);
    };
    window.addEventListener("open-cv", onOpen);
    return () => window.removeEventListener("open-cv", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-label={c.cta.cv}
      onClose={() => setOpen(false)}
      className="m-0 h-dvh max-h-none w-full max-w-none flex-col bg-paper text-ink open:flex"
    >
      <div className="flex flex-col gap-3 border-b border-line px-5 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p className="font-semibold tracking-tight-brand">{c.cta.cv}</p>
        <div className="flex gap-2">
          <a href={LINKS.cv} download className="btn btn-primary flex-1 sm:flex-none">
            {c.cta.download}
          </a>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="btn btn-secondary flex-1 sm:flex-none"
          >
            {c.cta.close}
          </button>
        </div>
      </div>
      {open && <iframe src={LINKS.cv} title={c.cta.cv} className="w-full flex-1" />}
    </dialog>
  );
}
