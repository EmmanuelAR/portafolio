import Link from "next/link";
import MaterialChrome from "@/components/material/MaterialChrome";
import { materials } from "@/lib/material/registry";

export default function MaterialIndex() {
  return (
    <MaterialChrome>
      <main id="contenido" className="shell flex-1 pb-20 pt-28 sm:pb-28 sm:pt-32">
        <h1 className="text-display font-semibold">Material</h1>
        <ul className="mt-12 list-none border-t border-line p-0">
          {materials.map((material) => (
            <li key={material.slug} className="border-b border-line">
              <Link
                href={`/material/${material.slug}`}
                className="block py-8 text-inherit no-underline sm:py-10"
              >
                <h2 className="m-0 text-title font-semibold">
                  <span className="link-grow">{material.title}</span>
                </h2>
                <p className="mt-3 mb-0 max-w-[42ch] text-lg text-ink-2">{material.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </MaterialChrome>
  );
}
