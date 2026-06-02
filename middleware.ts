import { NextRequest, NextResponse } from "next/server"

const COOKIE_NAME = "admin_session"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // 모든 응답에 pathname 헤더 추가 (레이아웃에서 라우트 감지용)
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-pathname", pathname)

  // /admin/login 은 보호 대상에서 제외
  if (pathname === "/admin/login") {
    // 이미 인증된 상태에서 로그인 페이지 접근 시 대시보드로 리다이렉트
    const session = request.cookies.get(COOKIE_NAME)
    if (session?.value === "authenticated") {
      return NextResponse.redirect(new URL("/admin", request.url))
    }
    return NextResponse.next({ request: { headers: requestHeaders } })
  }

  // /admin/* 경로 보호
  const session = request.cookies.get(COOKIE_NAME)
  if (!session || session.value !== "authenticated") {
    const loginUrl = new URL("/admin/login", request.url)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ["/admin/:path*"],
}
