import { cookies } from "next/headers";
import {
  MATERIAL_COOKIE,
  readMaterialPassword,
  tokenMatchesPassword,
} from "@/lib/material/access";

export type MaterialGate = "unavailable" | "locked" | "open";

export function materialCookieOptions(): {
  httpOnly: true;
  secure: boolean;
  sameSite: "lax";
  path: "/material";
  maxAge: number;
} {
  return {
    httpOnly: true,
    // Browsers drop Secure cookies on http://localhost. Vercel preview and
    // production both run with NODE_ENV=production, so the deployed cookie is Secure.
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/material",
    maxAge: 60 * 60 * 8,
  };
}

export async function materialGate(): Promise<MaterialGate> {
  const password = readMaterialPassword();
  if (!password) return "unavailable";
  const token = (await cookies()).get(MATERIAL_COOKIE)?.value;
  if (!(await tokenMatchesPassword(token, password))) return "locked";
  return "open";
}
