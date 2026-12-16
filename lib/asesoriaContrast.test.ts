import { readFileSync } from "node:fs";
import { join } from "node:path";

/** WCAG relative luminance contrast for two #rrggbb colors. */
function contrast(foreground: string, background: string): number {
  const channel = (hex: string, start: number) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((start) => channel(hex, start));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

const PAIRS = [
  ["#0a0a0a", "#ffffff"],
  ["#0a0a0a", "#f7f7f8"],
  ["#444444", "#ffffff"],
  ["#444444", "#f7f7f8"],
  ["#0a0a0a", "#a4c7f1"],
  ["#0a0a0a", "#8fb6e6"],
  ["#ffffff", "#000000"],
  ["#f2f2f2", "#000000"],
  ["#ffffff", "#0a0a0a"],
] as const;

test("asesorías color pairs clear 4.5:1", () => {
  for (const [foreground, background] of PAIRS) {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(4.5);
  }
});

function mixOn(inkHex: string, background: string, percent: number): string {
  const channel = (hex: string, start: number) => parseInt(hex.slice(start, start + 2), 16);
  const mix = (start: number) =>
    Math.round((percent / 100) * channel(inkHex, start) + (1 - percent / 100) * channel(background, start));
  return [1, 3, 5].map((start) => mix(start).toString(16).padStart(2, "0")).join("");
}

test("problem numbers are quieter than body text and stronger than a faint wash", () => {
  const css = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");
  const rule = css.match(/\.problem-num \{[^}]+\}/)?.[0] ?? "";
  expect(rule).toContain("color-mix(in srgb, var(--asesoria-ink) 40%, transparent)");
  const mist = "#f7f7f8";
  const ink = "#0a0a0a";
  const number = `#${mixOn(ink, mist, 40)}`;
  const faint = `#${mixOn(ink, mist, 18)}`;
  expect(contrast(number, mist)).toBeGreaterThan(contrast(faint, mist));
  expect(contrast(number, mist)).toBeLessThan(contrast("#444444", mist));
});

test("asesorías tokens use the ear.dev blue and drop the green button", () => {
  const css = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");
  const block = css.slice(css.indexOf("Asesorías palette"));
  expect(block).toContain("--asesoria-cta: #a4c7f1");
  expect(block).toContain("--asesoria-cta-hover: #8fb6e6");
  expect(block).toContain("--asesoria-ink: #0a0a0a");
  expect(block).toContain("--asesoria-secondary: #444444");
  expect(block).not.toMatch(/25d366|1ebd5a|#f1a4a6/i);
});
