import createMiddleware from "next-intl/middleware"
import { NextResponse, type NextRequest } from "next/server"
import { routing } from "./i18n/routing"

const intlMiddleware = createMiddleware(routing)

export default function middleware(request: NextRequest) {
  const response = intlMiddleware(request)

  // 根路径重定向应为永久重定向(308)以传递SEO权重
  // next-intl 默认使用 307，但根路径 / → /en 是永久性架构决策
  if (request.nextUrl.pathname === "/" && response.status === 307) {
    const location = response.headers.get("location")
    if (location) {
      return NextResponse.redirect(location, 308)
    }
  }

  return response
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
}
