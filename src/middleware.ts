import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decodeToken } from "./utils/decodeToken";

const OLD_AUTH = ["/login", "/signup"];

const AUTH_ROUTES = ["/forgot-password", "/reset-password"];

const DESIGNER_ROUTES = [
  "/view-royalities",
  "/royal-dashboard",
  "/withdraw-funds",
  "/royalty-report",
  "/transaction-reports",
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 🔹 Get token from cookies (middleware can’t use localStorage)
  const cookieHeader = request.headers.get("cookie"); // full cookie string
  console.log("Cookie Header:", cookieHeader);

  // If you want the value of auth_token specifically:
  const token = cookieHeader
    ?.split("; ")
    .find((row) => row.startsWith("auth_token="))
    ?.split("=")[1];

  const isDesignerRoute = DESIGNER_ROUTES.includes(pathname);
  const isMerchantRoute = pathname.startsWith("/merchant");
  console.log("isProtected:", pathname, isDesignerRoute);

  const isAuthRoute = AUTH_ROUTES.includes(pathname);
  const isOldAuth = OLD_AUTH.includes(pathname);
  console.log("isAuthRoute", isAuthRoute);
  console.log("isoldAuth", pathname, isOldAuth);
  console.log("Auth Token:", !!token);
  // 🔓 No token
  if (!token) {
    if (isMerchantRoute || isDesignerRoute || isOldAuth) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  const user = token ? await decodeToken(token) : null;

  if (!user) {
    const res = NextResponse.redirect(new URL("/", request.url));
    res.cookies.delete("auth_token");
    return res;
  }

  if (isAuthRoute) {
    return NextResponse.redirect(
      new URL(
        user.role === "merchant" ? "/merchant" : "/royal-dashboard",
        request.url
      )
    );
  }

  // 🚫 Role-based access

  if (
    user.role === "merchant" &&
    (["/"].includes(pathname) || isDesignerRoute)
  ) {
    return NextResponse.redirect(new URL("/merchant", request.url));
  }

  if (user.role === "designer" && isMerchantRoute) {
    return NextResponse.redirect(new URL("/royal-dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/).*)"],
};
