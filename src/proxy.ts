import { NextResponse, type NextRequest } from "next/server";

/** Sends any URL without a language prefix to the default language: / → /vi, /about → /vi/about */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/vi${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Skips language routes, the API, Next internals, and any file with an extension.
  matcher: ["/((?!(?:vi|en|api|_next|og)(?:/|$)|.*\\..*).*)"],
};
