import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("auth_token")?.value;

  const { pathname } = request.nextUrl;
  const AUTH_PAGES = ["/login", "/register"];
  const PROTECTED_ROUTES = ["/dashboard"];

  const isAuthPage = AUTH_PAGES.some((page) => pathname.startsWith(page));

  const isProtectedPage = PROTECTED_ROUTES.some((page) =>
    pathname.startsWith(page),
  );

  if (!token && isProtectedPage) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};
