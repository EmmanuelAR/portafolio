import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  MATERIAL_COOKIE,
  ROBOTS_TAG,
  materialPathKind,
  readMaterialPassword,
  tokenMatchesPassword,
} from "@/lib/material/access";

export async function middleware(request: NextRequest) {
  const { searchParams, pathname } = request.nextUrl;
  const langParam = searchParams.get("lang");
  const lang = langParam === "en" ? "en" : "es";

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-lang", lang);

  const kind = materialPathKind(pathname);
  if (kind !== "other") {
    const password = readMaterialPassword();
    const token = request.cookies.get(MATERIAL_COOKIE)?.value;
    const authed = password ? await tokenMatchesPassword(token, password) : false;

    // The index renders the password form. Deeper paths must not render until signed in.
    if (kind === "child" && !authed) {
      const url = request.nextUrl.clone();
      url.pathname = "/material";
      url.search = "";
      const redirectResponse = NextResponse.redirect(url);
      redirectResponse.headers.set("X-Robots-Tag", ROBOTS_TAG);
      return redirectResponse;
    }

    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });
    response.headers.set("X-Robots-Tag", ROBOTS_TAG);
    return response;
  }

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    "/material/:path*",
    "/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|opengraph-image|robots.txt|sitemap.xml|brand/|images/|.*\\.html$).*)",
  ],
};
