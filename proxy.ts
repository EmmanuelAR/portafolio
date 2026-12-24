import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  MATERIAL_COOKIE,
  ROBOTS_TAG,
  materialPathKind,
  readMaterialPassword,
  tokenMatchesPassword,
} from "@/lib/material/access";

/** Guards /material only. Public pages are static and never reach this code. */
export async function proxy(request: NextRequest) {
  const password = readMaterialPassword();
  const token = request.cookies.get(MATERIAL_COOKIE)?.value;
  const authed = password ? await tokenMatchesPassword(token, password) : false;

  // The index renders the password form. Deeper paths must not render until signed in.
  if (materialPathKind(request.nextUrl.pathname) === "child" && !authed) {
    const url = request.nextUrl.clone();
    url.pathname = "/material";
    url.search = "";
    const redirectResponse = NextResponse.redirect(url);
    redirectResponse.headers.set("X-Robots-Tag", ROBOTS_TAG);
    return redirectResponse;
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", ROBOTS_TAG);
  return response;
}

export const config = {
  matcher: ["/material/:path*"],
};
