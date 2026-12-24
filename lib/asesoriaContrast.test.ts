import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");
const theme = css.slice(css.indexOf("@theme"), css.indexOf("html {"));

function token(name: string): string {
  const value = theme.match(new RegExp(`--color-${name}: (#[0-9a-f]{6});`))?.[1];
  if (!value) throw new Error(`missing token ${name}`);
  return value;
}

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

/** Every text and background token that meet somewhere on the site. */
const PAIRS = [
  ...["ink", "ink-2", "ink-3"].flatMap((text) =>
    ["paper", "mist", "blue-wash"].map((background) => [text, background])
  ),
  ["ink", "blue"],
  ["ink", "blue-hover"],
  ["paper", "ink"],
  ["on-ink", "ink"],
];

test("every text token clears 4.5:1 on the backgrounds it is used on", () => {
  for (const [text, background] of PAIRS) {
    expect(contrast(token(text), token(background)), `${text} on ${background}`).toBeGreaterThanOrEqual(4.5);
  }
});

test("brand colors stay the approved ones", () => {
  expect(token("blue")).toBe("#a4c7f1");
  expect(token("blue-hover")).toBe("#8fb6e6");
  expect(token("ink")).toBe("#0a0a0a");
  expect(css).not.toMatch(/25d366|1ebd5a|#f1a4a6/i);
});

function sources(dir: string): string[] {
  return readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".tsx") && !file.includes(".test.") && !/ \d+\.tsx$/.test(file))
    .map((file) => join(dir, file));
}

test("components take color from the tokens, without loose hex or faded ink", () => {
  // The slides of /material are a finished deck with its own look.
  const files = sources("components").filter((file) => !/slides-view|Presenta/.test(file));
  for (const file of files) {
    const code = readFileSync(file, "utf8");
    expect(code, file).not.toMatch(/\[#[0-9a-f]{3,8}\]|["'`]#[0-9a-f]{6}["'`]/i);
    expect(code, file).not.toMatch(/text-ink\/\d/);
  }
});
