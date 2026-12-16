"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EMMANUEL_PHOTO } from "@/lib/asesoriaLanding";
import { REDUCED } from "@/lib/gsap";

const MAX_TILT = 8;

export default function EmmanuelPhoto({
  priority = false,
  sizes,
  chip,
}: {
  priority?: boolean;
  sizes: string;
  chip?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia after hydration
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const reset = () => {
    setActive(false);
    setTilt({ x: 0, y: 0 });
  };

  const onMove = (clientX: number, clientY: number) => {
    if (reduced) return;
    const node = root.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width - 0.5;
    const py = (clientY - rect.top) / rect.height - 0.5;
    setActive(true);
    setTilt({ x: -(py * MAX_TILT * 2), y: px * MAX_TILT * 2 });
  };

  return (
    <div className="about-photo w-full">
      <div
        ref={root}
        className="about-photo-stage group relative w-full [perspective:800px]"
        onPointerMove={(event) => onMove(event.clientX, event.clientY)}
        onPointerLeave={reset}
        onBlur={reset}
        onFocus={() => setActive(true)}
        tabIndex={0}
      >
        <div
          className="about-photo-card relative overflow-hidden rounded-[4px] transition-transform duration-200 ease-out will-change-transform"
          style={
            reduced
              ? undefined
              : {
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${active ? 1.03 : 1})`,
                }
          }
        >
          <Image
            src={EMMANUEL_PHOTO.src}
            alt={EMMANUEL_PHOTO.alt}
            width={EMMANUEL_PHOTO.width}
            height={EMMANUEL_PHOTO.height}
            sizes={sizes}
            priority={priority}
            className={`aspect-[3/4] w-full object-cover object-[center_28%] transition-[filter,transform] duration-500 ease-out ${
              reduced
                ? "grayscale-0"
                : "grayscale group-hover:grayscale-0 group-focus-within:grayscale-0"
            }`}
          />
        </div>
      </div>
      {chip ? (
        <p className="mono-label mt-3 inline-flex max-w-full items-center rounded-full border border-[var(--asesoria-line)] bg-[var(--asesoria-paper)] px-3 py-1">
          {chip}
        </p>
      ) : null}
    </div>
  );
}
