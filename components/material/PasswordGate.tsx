"use client";

import { useActionState } from "react";
import { unlockMaterial, type UnlockState } from "@/app/material/actions";

const initial: UnlockState = { error: "" };

export default function PasswordGate() {
  const [state, action, pending] = useActionState(unlockMaterial, initial);

  return (
    <main className="flex min-h-dvh items-center justify-center px-6 py-16">
      <form action={action} className="w-full max-w-[420px] rounded-[28px] bg-[#F9F8F6] px-8 py-10 sm:px-10">
        <h1 className="text-[40px] leading-none font-semibold tracking-[-0.045em] text-[#14151D]">
          Material
        </h1>
        <label htmlFor="material-password" className="mt-8 block text-sm font-medium text-[#6E6E73]">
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
          className="mt-2 w-full rounded-2xl bg-white px-4 py-3 text-base text-[#14151D] outline-none ring-1 ring-transparent focus:ring-[#9159FE]"
        />
        {state.error ? (
          <p role="alert" className="mt-3 text-sm font-medium text-[#14151D]">
            {state.error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="mt-6 w-full rounded-full bg-[#9159FE] px-4 py-3 text-base font-semibold text-white disabled:opacity-60"
        >
          Entrar
        </button>
      </form>
    </main>
  );
}
