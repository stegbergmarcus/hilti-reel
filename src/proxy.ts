import { NextRequest, NextResponse } from "next/server"
import { jwtVerify } from "jose"

const SECRET = new TextEncoder().encode(
  process.env.AUTH_SECRET || "fallback-secret-please-set-AUTH_SECRET-in-env"
)

const COOKIE_NAME = "bjj-auth"

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Redirect root to dashboard
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  const token = request.cookies.get(COOKIE_NAME)?.value

  const isAuthenticated = token
    ? await jwtVerify(token, SECRET)
        .then(() => true)
        .catch(() => false)
    : false

  // Redirect login page if already authenticated
  if (pathname === "/login" && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  // Protect dashboard and API routes (except auth endpoints)
  const isAuthRoute = pathname.startsWith("/api/auth/")
  if (
    (pathname.startsWith("/dashboard") || pathname.startsWith("/api")) &&
    !isAuthenticated &&
    !isAuthRoute
  ) {
    if (pathname.startsWith("/api")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/api/:path*", "/login"],
}
