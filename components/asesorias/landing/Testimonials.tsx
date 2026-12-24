"use client";

import { useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "@/lib/testimonials";
import InstagramEmbed from "./InstagramEmbed";

/**
 * Renders nothing until a reel is added to TESTIMONIALS.
 * Embeds load after the band scrolls into view.
 */
export default function Testimonials({ title, label }: { title: string; label: string }) {
  if (TESTIMONIALS.length === 0) return null;
  return <TestimonialsLive title={title} label={label} />;
}

function TestimonialsLive({ title, label }: { title: string; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setReady(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="testimonios" className="band-paper">
      <div className="shell py-16 sm:py-24 lg:py-28">
        <h2 className="max-w-[16ch] text-3xl font-semibold tracking-tight-brand text-balance sm:text-5xl">{title}</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <li key={item.url}>
              {ready ? (
                <InstagramEmbed permalink={item.url} label={label} title={item.title} />
              ) : (
                <div className="min-h-[630px]" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
