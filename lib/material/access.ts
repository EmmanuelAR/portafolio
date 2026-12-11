/** Server-only name. Never read this from a NEXT_PUBLIC_ variable. */
export const MATERIAL_PASSWORD_ENV = "MATERIAL_PASSWORD";

export const MATERIAL_COOKIE = "material_access";

/** Sent on every /material response. */
export const ROBOTS_TAG = "noindex, nofollow";

const ACCESS_MESSAGE = "material-access-v1";

/**
 * Returns the password exactly as stored. Spaces are significant.
 * An empty string counts as unset.
 */
export function readMaterialPassword(
  env: Record<string, string | undefined> = process.env,
): string | undefined {
  const value = env[MATERIAL_PASSWORD_ENV];
  if (typeof value !== "string" || value.length === 0) return undefined;
  return value;
}

export function materialPathKind(pathname: string): "index" | "child" | "other" {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  if (path === "/material") return "index";
  if (path.startsWith("/material/")) return "child";
  return "other";
}

function toHex(bytes: Uint8Array): string {
  let hex = "";
  for (const byte of bytes) hex += byte.toString(16).padStart(2, "0");
  return hex;
}

/** HMAC of a fixed message, keyed by the password. The cookie stores this, never the password. */
export async function accessToken(password: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(ACCESS_MESSAGE),
  );
  return toHex(new Uint8Array(signature));
}

/** Constant-time string compare. Different lengths still walk the longer input. */
export function timingSafeEqualString(a: string, b: string): boolean {
  const left = new TextEncoder().encode(a);
  const right = new TextEncoder().encode(b);
  const length = Math.max(left.length, right.length, 1);
  let diff = left.length ^ right.length;
  for (let i = 0; i < length; i++) diff |= (left[i] ?? 0) ^ (right[i] ?? 0);
  return diff === 0;
}

export async function passwordsMatch(input: string, expected: string): Promise<boolean> {
  const [left, right] = await Promise.all([accessToken(input), accessToken(expected)]);
  return timingSafeEqualString(left, right);
}

export async function tokenMatchesPassword(
  token: string | undefined,
  password: string,
): Promise<boolean> {
  const expected = await accessToken(password);
  return timingSafeEqualString(token ?? "", expected);
}
