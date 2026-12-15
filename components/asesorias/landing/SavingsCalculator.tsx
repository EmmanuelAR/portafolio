"use client";

import { useEffect, useRef, useState } from "react";
import { trackAdvisory } from "@/lib/asesoriaAnalytics";
import type { LandingCopy } from "@/lib/asesoriaLanding";
import { formatColones, formatHours, parseSavingsNumber, savingsEstimate } from "@/lib/savingsEstimate";

const KEYS = ["dailyHours", "daysPerMonth", "hourlyValue", "recoverablePercent"] as const;

export default function SavingsCalculator({
  copy,
  cta,
}: {
  copy: LandingCopy;
  cta: React.ReactNode;
}) {
  const [raw, setRaw] = useState<Record<(typeof KEYS)[number], string>>({
    dailyHours: "",
    daysPerMonth: "",
    hourlyValue: "",
    recoverablePercent: "",
  });
  const reported = useRef(false);

  const parsed = {
    dailyHours: parseSavingsNumber(raw.dailyHours),
    daysPerMonth: parseSavingsNumber(raw.daysPerMonth),
    hourlyValue: parseSavingsNumber(raw.hourlyValue),
    recoverablePercent: parseSavingsNumber(raw.recoverablePercent),
  };
  const ready = Object.values(parsed).every((value) => value !== null);
  const result = ready
    ? savingsEstimate({
        dailyHours: parsed.dailyHours as number,
        daysPerMonth: parsed.daysPerMonth as number,
        hourlyValue: parsed.hourlyValue as number,
        recoverablePercent: parsed.recoverablePercent as number,
      })
    : null;

  const signature = result ? `${result.hoursPerMonth}:${result.monthlyValue}` : "";
  useEffect(() => {
    if (!signature) {
      reported.current = false;
      return;
    }
    if (reported.current) return;
    reported.current = true;
    trackAdvisory("calculator_use", { button_id: "calculator", section: "calculadora" });
  }, [signature]);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {KEYS.map((key) => (
          <label key={key} className="block min-w-0 text-sm text-ink/80">
            {copy.fields[key]}
            <input
              value={raw[key]}
              inputMode="decimal"
              autoComplete="off"
              placeholder={copy.placeholder}
              aria-describedby="calculator-note"
              className="mt-2 w-full min-w-0 rounded-[4px] border border-ink/15 bg-paper px-3 py-3 text-base text-ink"
              onChange={(event) => setRaw((current) => ({ ...current, [key]: event.target.value }))}
            />
          </label>
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-3" aria-live="polite">
        <Output label={copy.outputs.hours} value={result ? formatHours(result.hoursPerMonth) : copy.placeholder} />
        <Output label={copy.outputs.month} value={result ? formatColones(result.monthlyValue) : copy.placeholder} />
        <Output label={copy.outputs.year} value={result ? formatColones(result.annualValue) : copy.placeholder} />
      </div>
      <p id="calculator-note" className="mt-4 max-w-[52ch] text-sm leading-relaxed text-ink/60">
        {copy.calculatorNote}
      </p>
      <div className="mt-6 w-full max-w-sm">{cta}</div>
    </div>
  );
}

function Output({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-[4px] border border-ink/10 p-4">
      <p className="mono-label">{label}</p>
      <p className="mt-2 text-xl font-medium tracking-tight-brand text-ink">{value}</p>
    </div>
  );
}
