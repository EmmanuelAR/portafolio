"use client";

import { useActionState } from "react";
import { unlockMaterial, type UnlockState } from "@/app/material/actions";

const initial: UnlockState = { error: "" };

export default function PasswordGate() {
  const [state, action, pending] = useActionState(unlockMaterial, initial);

  return (
    <main className="shell flex flex-1 flex-col justify-center pt-28 pb-16">
      <h1 className="text-display font-medium tracking-brand">Material</h1>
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
          className="mt-3 w-full rounded-[4px] border border-ink/20 bg-paper px-4 py-3 text-base text-ink outline-none focus:border-ink"
        />
        {state.error ? (
          <p role="alert" className="mt-3 text-sm font-medium text-ink">
            {state.error}
          </p>
        ) : null}
        <button type="submit" disabled={pending} className="btn btn-primary mt-6 disabled:opacity-60">
          Entrar
        </button>
      </form>
    </main>
  );
}
