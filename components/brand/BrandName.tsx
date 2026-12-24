import { BRAND } from "@/lib/content";

const [FIRST_NAME] = BRAND.split(" ");

/**
 * Site name in the headers. Narrow phones get the first name so the menu button
 * stays inside the bar. The parent carries the full name as its accessible name.
 */
export function BrandName() {
  return (
    <span className="whitespace-nowrap text-[17px] font-medium tracking-brand">
      <span className="min-[440px]:hidden">{FIRST_NAME}</span>
      <span className="hidden min-[440px]:inline">{BRAND}</span>
    </span>
  );
}
