import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, localePath } from "@/lib/i18n";
import { isLiveLocale, isLivePage } from "@/lib/live";

/**
 * - Adds the default language to URLs without one: / → /vi, /contact → /vi/contact
 * - Sends pages and languages that are not open yet (content/launch.ts) to the closest open one.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const [, first = "", ...rest] = url.pathname.split("/");
  const asked = isLocale(first) ? first : null;
  const path = asked ? `/${rest.join("/")}` : url.pathname;

  // Lets the tests, and you on your own machine, open every page.
  const showAll = process.env.SHOW_HIDDEN_PAGES === "true";
  const locale = asked && (showAll || isLiveLocale(asked)) ? asked : defaultLocale;
  const open = showAll || isLivePage(path);
  if (asked === locale && open) return NextResponse.next();

  url.pathname = localePath(locale, open ? path : "/");
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Skips the API, Next internals, social images, and any file with an extension.
  matcher: ["/((?!(?:api|_next|og)(?:/|$)|.*\\..*).*)"],
};
