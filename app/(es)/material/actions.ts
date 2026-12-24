"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { MATERIAL_COOKIE, accessToken, passwordsMatch, readMaterialPassword } from "@/lib/material/access";
import { materialCookieOptions } from "@/lib/material/session";

export type UnlockState = { error: string };

export async function unlockMaterial(
  _state: UnlockState,
  formData: FormData,
): Promise<UnlockState> {
  const expected = readMaterialPassword();
  if (!expected) return { error: "No disponible" };

  const submitted = formData.get("password");
  if (typeof submitted !== "string" || !(await passwordsMatch(submitted, expected))) {
    return { error: "Contraseña incorrecta." };
  }

  const token = await accessToken(expected);
  (await cookies()).set(MATERIAL_COOKIE, token, materialCookieOptions());
  redirect("/material");
}
