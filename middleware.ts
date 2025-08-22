import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname, origin } = request.nextUrl

  const authCookie = request.cookies.get("popx_auth")?.value
  const isAuthed = Boolean(authCookie)

  // Protect /account
  if (pathname.startsWith("/account") && !isAuthed) {
    const url = new URL("/login", origin)
    // Optional: preserve intended path
    url.searchParams.set("next", pathname)
    return NextResponse.redirect(url)
  }

  // Redirect authed users away from login/register
  if ((pathname === "/login" || pathname === "/register") && isAuthed) {
    return NextResponse.redirect(new URL("/account", origin))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/account/:path*", "/login", "/register"],
}
