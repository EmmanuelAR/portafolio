import Link from "next/link";

export default function MaterialNotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-[#14151D]">
      <p className="text-2xl font-medium tracking-tight">No encontrado</p>
      <Link href="/material" className="font-semibold text-[#6B3FD4] no-underline">
        Material
      </Link>
    </main>
  );
}
