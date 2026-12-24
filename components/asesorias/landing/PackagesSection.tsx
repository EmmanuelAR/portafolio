import { whatsappUrl } from "@/lib/asesorias";
import { whatsappMessage, type LandingCopy } from "@/lib/asesoriaLanding";
import type { Lang } from "@/lib/i18n";
import { trackAdvisory } from "@/lib/asesoriaAnalytics";
import SectionTitle from "./SectionTitle";

type Pack = LandingCopy["packages"][number];
type Featured = Extract<Pack, { recommended: true }>;

const CARD = "rounded-[12px] border bg-[var(--asesoria-paper)] p-6 sm:p-8";

const isFeatured = (pack: Pack): pack is Featured => "recommended" in pack;

export default function PackagesSection({
  copy,
  lang,
  callHref,
}: {
  copy: LandingCopy;
  lang: Lang;
  callHref: string;
}) {
  const featured = copy.packages.find(isFeatured);
  const rest = copy.packages.filter((pack) => !isFeatured(pack));

  return (
    <>
      <SectionTitle>{copy.packagesTitle}</SectionTitle>
      <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-secondary">{copy.packagesNote}</p>

      <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6">
        <div
          className={`${CARD} flex flex-col gap-5 border-[var(--asesoria-line)] lg:flex-row lg:items-center lg:justify-between lg:gap-12`}
        >
          <div className="max-w-[56ch]">
            <Situation>{copy.undecided.situation}</Situation>
            <p className="mt-2 text-base leading-relaxed text-secondary">{copy.undecided.body}</p>
          </div>
          <a
            href={callHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary w-full shrink-0 sm:w-auto sm:self-start lg:self-center"
            onClick={() =>
              trackAdvisory(
                "cta_click",
                { button_id: "pkg_call", package: "", location: "paquetes", type: "llamada_exploratoria" },
                { contact: true }
              )
            }
          >
            {copy.callCta}
          </a>
        </div>

        {featured ? <FeaturedCard pack={featured} copy={copy} lang={lang} /> : null}

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
          {rest.map((pack) => (
            <article
              key={pack.id}
              id={`pkg-${pack.id}`}
              className={`${CARD} flex scroll-mt-28 flex-col border-[var(--asesoria-line)]`}
            >
              <Situation>{pack.situation}</Situation>
              <PackName pack={pack} />
              <Includes items={pack.includes} className="mt-6 mb-8" />
              <div className="mt-auto">
                <PackLink pack={pack} lang={lang} className="btn btn-secondary w-full" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

function FeaturedCard({ pack, copy, lang }: { pack: Featured; copy: LandingCopy; lang: Lang }) {
  return (
    // Links to #sesion are already out there, so the card keeps that id.
    <article
      id="sesion"
      className={`${CARD} grid scroll-mt-28 gap-8 border-[var(--asesoria-ink)] lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-12`}
    >
      <div className="flex flex-col items-start">
        <p className="rounded-[4px] bg-[var(--asesoria-wash)] px-2.5 py-1 text-sm font-medium">{copy.recommended}</p>
        <Situation className="mt-5 sm:text-3xl sm:leading-tight">{pack.situation}</Situation>
        <PackName pack={pack} />
      </div>
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <p className="font-medium">{copy.includesLabel}</p>
        <Includes items={pack.includes} className="mt-4" />
        <p className="mt-6 text-sm leading-relaxed text-secondary">
          <span className="font-medium text-ink">{copy.excludesLabel}. </span>
          {pack.excludes} {pack.note}
        </p>
      </div>
      <PackLink
        pack={pack}
        lang={lang}
        className="btn btn-cta w-full lg:col-start-1 lg:row-start-2 lg:w-fit lg:self-start"
      />
    </article>
  );
}

function Situation({ children, className = "" }: { children: string; className?: string }) {
  return (
    <h3 className={`text-xl font-semibold leading-snug tracking-tight-brand text-balance ${className}`}>
      “{children}”
    </h3>
  );
}

function PackName({ pack }: { pack: Pack }) {
  return (
    <p className="mt-3 text-base leading-relaxed">
      <span className="font-medium">{pack.name}</span>
      <span className="block text-sm text-secondary">{pack.format}</span>
    </p>
  );
}

function Includes({ items, className }: { items: readonly string[]; className: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-relaxed text-secondary">
          <CheckIcon />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function PackLink({ pack, lang, className }: { pack: Pack; lang: Lang; className: string }) {
  return (
    <a
      href={whatsappUrl(whatsappMessage(lang, pack.message))}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() =>
        trackAdvisory(
          "cta_click",
          { button_id: `pkg_${pack.id}`, package: pack.id, location: `pkg_${pack.id}`, type: "whatsapp" },
          { contact: true }
        )
      }
    >
      {pack.cta}
    </a>
  );
}

function CheckIcon() {
  return (
    <svg className="mt-1.5 size-3.5 shrink-0 text-ink" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M2.5 8.5 6.25 12.25 13.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
