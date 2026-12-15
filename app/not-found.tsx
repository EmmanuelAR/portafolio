import { Face } from "@/components/brand/Face";

export default function NotFound() {
  return (
    <main className="shell flex min-h-dvh flex-col justify-end pb-16 pt-28">
      <Face expression="serious" priority />
      <h1 className="mt-6 max-w-[12ch] text-display font-medium tracking-brand text-balance">
        esta página no existe.
      </h1>
      {/* Full navigation so the marker view transition can run. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className="btn btn-primary mt-10 w-fit">
        volver al inicio
      </a>
    </main>
  );
}
