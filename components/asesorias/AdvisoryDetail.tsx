"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { LanguageProvider, useLang, useLinkWithLang, type Lang } from "@/lib/i18n";
import { asesoriasUi, advisoryCopy, whatsappUrl, type Advisory } from "@/lib/asesorias";
import { trackMeta } from "@/lib/metaPixel";
import { MarksProvider } from "../marker/MarksProvider";
import MotionRoot from "../MotionRoot";
import SiteChrome from "../SiteChrome";
import CommercialLanding from "./landing/CommercialLanding";

const LANDING_SLUG = "el-empleado-que-no-se-cansa";

function WhatsAppButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-cta w-full"
      onClick={() => trackMeta("Contact")}
    >
      {label}
    </a>
  );
}

function Block({
  index,
  label,
  children,
  className = "mt-12 border-t border-ink/10 pt-12 sm:mt-16 sm:pt-16",
}: {
  index: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="grid gap-y-6 md:grid-cols-[minmax(9rem,12rem)_minmax(0,1fr)] md:gap-x-12">
        <h2 className="mono-label">
          <span aria-hidden className="text-ink/35">
            {index}
          </span>
          <span aria-hidden className="mx-2 text-ink/25">
            —
          </span>
          {label}
        </h2>
        {children}
      </div>
    </section>
  );
}

function BulletList({ items, loose = false }: { items: string[]; loose?: boolean }) {
  return (
    <ul className={`text-lg leading-snug text-ink/80 sm:text-xl ${loose ? "space-y-4" : "space-y-3"}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DetailInner({
  advisory,
  showBackLink,
}: {
  advisory: Advisory;
  showBackLink: boolean;
}) {
  const { lang } = useLang();
  const linkWithLang = useLinkWithLang();
  const ui = asesoriasUi[lang];
  const copy = advisoryCopy(advisory, lang);
  const isLanding = advisory.slug === LANDING_SLUG;

  useEffect(() => {
    if (!isLanding) return;
    trackMeta("ViewContent");
  }, [isLanding]);

  if (isLanding) {
    return (
      <div className="asesorias min-h-dvh bg-paper text-ink">
        <SiteChrome />
        <MotionRoot>
        {showBackLink ? (
          <div className="shell pt-28 sm:pt-32">
            <Link
              href={linkWithLang("/asesorias")}
              className="link-grow mono-label inline-flex min-h-11 items-center text-ink/55 transition-colors hover:text-ink"
            >
              ← {ui.backToList}
            </Link>
          </div>
        ) : null}
        <CommercialLanding disclaimers={copy.disclaimers} />
        </MotionRoot>
      </div>
    );
  }

  const wa = whatsappUrl(copy.whatsappMessage);

  return (
    <div className="asesorias min-h-dvh bg-paper text-ink">
      <SiteChrome />
      <main className="shell pb-24 pt-28 sm:pb-32 sm:pt-32">
        {showBackLink ? (
          <Link
            href={linkWithLang("/asesorias")}
            className="link-grow mono-label inline-flex min-h-11 items-center text-ink/55 transition-colors hover:text-ink"
          >
            ← {ui.backToList}
          </Link>
        ) : null}

        <p className={`mono-label ${showBackLink ? "mt-5 sm:mt-8" : ""}`}>{copy.serviceLabel}</p>
        <h1 className="mt-3 max-w-[18ch] text-display font-medium tracking-brand text-balance sm:mt-4">
          {copy.title}
        </h1>
        <p className="mt-4 max-w-[52ch] text-lead text-ink/80 text-balance">{copy.tagline}</p>
        <div className="mt-5 w-full max-w-sm">
          <WhatsAppButton href={wa} label={copy.whatsappCta} />
        </div>
        <Block index="00" label={copy.hookLabel}>
          <div className="max-w-[48ch]">
            <h2 className="text-title font-medium tracking-tight-brand text-balance">{copy.hookTitle}</h2>
            <p className="mt-4 text-lg leading-snug text-ink/70 sm:text-xl">{copy.hookBody}</p>
          </div>
        </Block>
        <Block index="01" label={copy.aboutHeading}>
          <BulletList items={copy.about} />
        </Block>
        <Block index="02" label={copy.deliverablesHeading}>
          <BulletList items={copy.deliverables} loose />
        </Block>
        <Block index="03" label={copy.logisticsHeading}>
          <dl className="grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="mono-label">{copy.durationLabel}</dt>
              <dd className="mt-2 text-lg text-ink/80">{copy.duration}</dd>
            </div>
            <div>
              <dt className="mono-label">{copy.scheduleLabel}</dt>
              <dd className="mt-2 text-lg text-ink/80">{copy.schedule}</dd>
            </div>
            <div>
              <dt className="mono-label">{copy.paymentLabel}</dt>
              <dd className="mt-2 text-lg text-ink/80">{copy.payment}</dd>
            </div>
          </dl>
        </Block>
        <section className="mt-12 border-t border-ink/10 pt-12 sm:mt-16 sm:pt-16">
          <div className="w-full max-w-sm">
            <WhatsAppButton href={wa} label={copy.whatsappCta} />
          </div>
          <ul className="mt-10 max-w-[52ch] space-y-3 text-sm leading-relaxed text-quiet">
            {copy.disclaimers.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <Link
            href="/material"
            rel="nofollow"
            className="mt-4 inline-flex min-h-11 min-w-11 items-center text-sm text-quiet underline underline-offset-4"
          >
            Material
          </Link>
        </section>
      </main>
    </div>
  );
}

export default function AdvisoryDetail({
  advisory,
  lang,
  showBackLink = false,
}: {
  advisory: Advisory;
  lang?: Lang;
  /** Shown only when another advisory exists to return to. */
  showBackLink?: boolean;
}) {
  return (
    <LanguageProvider initialLang={lang}>
      <MarksProvider scope="asesorias" face="calm">
        <DetailInner advisory={advisory} showBackLink={showBackLink} />
      </MarksProvider>
    </LanguageProvider>
  );
}
