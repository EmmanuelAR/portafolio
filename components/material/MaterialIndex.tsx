import Link from "next/link";
import { materials } from "@/lib/material/registry";

export default function MaterialIndex() {
  return (
    <main className="min-h-dvh bg-white px-[clamp(1.25rem,6vw,6rem)] py-[clamp(2rem,6vw,6rem)] text-[#14151D]">
      <h1 className="m-0 text-[clamp(3rem,6vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
        Material
      </h1>
      <ul className="mt-12 grid list-none grid-cols-[repeat(auto-fill,minmax(320px,460px))] gap-6 p-0">
        {materials.map((material) => (
          <li key={material.slug}>
            <Link
              href={`/material/${material.slug}`}
              className="flex min-h-[220px] flex-col rounded-[28px] bg-[#F9F8F6] p-8 text-inherit no-underline transition-colors hover:bg-[#EFEAFB]"
            >
              <h2 className="m-0 text-[2rem] leading-tight font-semibold tracking-[-0.03em]">
                {material.title}
              </h2>
              <p className="mt-3 mb-0 text-lg leading-snug text-[#6E6E73]">{material.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
