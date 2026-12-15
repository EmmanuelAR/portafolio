export type SavingsInput = {
  dailyHours: number;
  daysPerMonth: number;
  hourlyValue: number;
  recoverablePercent: number;
};

export type SavingsResult = {
  hoursPerMonth: number;
  monthlyValue: number;
  annualValue: number;
};

/** Empty or non-numeric text is not a number. The page starts from blanks, not sample figures. */
export function parseSavingsNumber(raw: string): number | null {
  const trimmed = raw.trim().replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
}

/**
 * hours/month = daily hours × days × recoverable%.
 * monthly value = hours/month × hourly value.
 * annual = monthly × 12.
 * Returns null when the percent is outside 0–100 or any input is negative.
 */
export function savingsEstimate(input: SavingsInput): SavingsResult | null {
  const values = [input.dailyHours, input.daysPerMonth, input.hourlyValue, input.recoverablePercent];
  if (values.some((value) => !Number.isFinite(value) || value < 0)) return null;
  if (input.recoverablePercent > 100) return null;
  const hoursPerMonth = input.dailyHours * input.daysPerMonth * (input.recoverablePercent / 100);
  const monthlyValue = hoursPerMonth * input.hourlyValue;
  return {
    hoursPerMonth,
    monthlyValue,
    annualValue: monthlyValue * 12,
  };
}

/** Currency symbol only for a number the visitor calculated. Not used in static copy. */
export function formatColones(value: number): string {
  return new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency: "CRC",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatHours(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}
