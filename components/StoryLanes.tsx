"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Decorative parallel lanes. The job list below is the accessible version. */
export default function StoryLanes({ jobs }: { jobs: { org: string; start: number }[] }) {
  const root = useRef<HTMLDivElement>(null);
  const now = new Date().getFullYear();
  const min = Math.min(...jobs.map((job) => job.start));
  const span = Math.max(now - min + 1, 1);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-lane]", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} aria-hidden className="mb-10 space-y-3">
      {jobs.map((job) => (
        <div key={job.org} className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-3">
          <span className="truncate font-mono text-[11px] tracking-wide text-ink/45">{job.org}</span>
          <div className="h-1.5 bg-ink/5">
            <div
              data-lane
              className="h-full origin-left bg-ink"
              style={{ width: `${((now - job.start + 1) / span) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
