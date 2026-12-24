"use client";

import { useActionState } from "react";
import { unlockMaterial, type UnlockState } from "@/app/(es)/material/actions";

const initial: UnlockState = { error: "" };

export default function PasswordGate() {
  const [state, action, pending] = useActionState(unlockMaterial, initial);

  return (
    <main id="contenido" className="shell flex flex-1 flex-col justify-center pt-28 pb-16">
      <h1 className="text-display font-semibold">Material</h1>
      <form action={action} className="mt-10 w-full max-w-md">
        <label htmlFor="material-password" className="mono-label">
          Contraseña
        </label>
        <input
          id="material-password"
          name="password"
          type="password"
          autoComplete="current-password"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "material-error" : undefined}
          className="mt-3 w-full rounded-control border border-ink-3 bg-paper px-4 py-3 text-base text-ink"
        />
        {state.error ? (
          <p id="material-error" role="alert" className="mt-3 text-sm font-medium text-ink">
            {state.error}
          </p>
        ) : null}
        <button type="submit" disabled={pending} className="btn btn-primary mt-6 disabled:opacity-60">
          {pending ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </main>
  );
}
