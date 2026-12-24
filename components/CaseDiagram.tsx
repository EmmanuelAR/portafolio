import type { CaseStudy } from "@/lib/content";

const INK = "var(--color-ink)";
const QUIET = "var(--color-ink-3)";
const BLUE = "var(--color-blue)";
const PAPER = "var(--color-paper)";

/** People go through the gate; the one that would have dropped out is caught. */
function Onboarding() {
  const rows = [40, 80, 120, 160, 200];
  return (
    <>
      <path d="M40 120H360" stroke="var(--color-line)" strokeWidth="2" />
      {rows.map((y) => (
        <g key={y}>
          <path d={`M56 ${y}H344`} stroke={QUIET} strokeWidth="1" strokeDasharray="2 6" />
          <circle cx="48" cy={y} r="7" fill={PAPER} stroke={INK} strokeWidth="1.5" />
          <circle cx="352" cy={y} r="7" fill={INK} />
        </g>
      ))}
      <rect x="150" y="20" width="100" height="200" rx="12" fill={BLUE} />
      <path d="M178 122l15 15 30-32" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

/** Account, key that stays on the device, wallet. */
function Wallet() {
  return (
    <>
      <path d="M112 120h36M252 120h36" stroke={INK} strokeWidth="1.5" />
      <path d="M142 114l6 6-6 6M282 114l6 6-6 6" fill="none" stroke={INK} strokeWidth="1.5" />
      <rect x="24" y="76" width="88" height="88" rx="12" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <circle cx="68" cy="108" r="12" fill="none" stroke={INK} strokeWidth="1.5" />
      <path d="M46 146c4-13 12-19 22-19s18 6 22 19" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      <rect x="156" y="42" width="88" height="156" rx="16" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <circle cx="200" cy="120" r="28" fill={BLUE} />
      <circle cx="191" cy="120" r="7" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M198 120h16v6M207 120v5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <rect x="292" y="84" width="84" height="72" rx="12" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M376 108h-26a12 12 0 000 24h26" fill="none" stroke={INK} strokeWidth="1.5" />
      <circle cx="352" cy="120" r="3" fill={INK} />
    </>
  );
}

const MATCHES = new Set([3, 11, 17, 26]);

/** One selfie on the left, a wall of photos on the right, a few of them matching. */
function Photos() {
  return (
    <>
      <circle cx="58" cy="120" r="36" fill={BLUE} />
      <circle cx="58" cy="110" r="11" fill="none" stroke={INK} strokeWidth="1.5" />
      <path d="M38 142c4-12 11-17 20-17s16 5 20 17" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M104 120h22M120 114l6 6-6 6" fill="none" stroke={INK} strokeWidth="1.5" />
      {Array.from({ length: 30 }, (_, i) => {
        const x = 144 + (i % 6) * 40;
        const y = 22 + Math.floor(i / 6) * 40;
        const match = MATCHES.has(i);
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="32"
            height="32"
            rx="4"
            fill={match ? BLUE : PAPER}
            stroke={match ? INK : "var(--color-line)"}
            strokeWidth={match ? 1.5 : 1}
          />
        );
      })}
    </>
  );
}

const DIAGRAMS = { snap: Onboarding, cavos: Wallet, framezz: Photos };

/** Static line diagram; the caption carries the meaning for everyone. */
export default function CaseDiagram({ id, caption }: { id: CaseStudy["id"]; caption: string }) {
  const Diagram = DIAGRAMS[id];
  return (
    <figure>
      <svg aria-hidden viewBox="0 0 400 240" className="block h-auto w-full rounded-card bg-mist p-5">
        <Diagram />
      </svg>
      <figcaption className="mt-3 text-sm leading-normal text-ink-2">{caption}</figcaption>
    </figure>
  );
}
