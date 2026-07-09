import { NextResponse } from "next/server"
import { getBaseUrl } from "@/lib/env"

/**
 * 根路径 /feed.xml 重定向到默认语言的 RSS feed
 */
export const dynamic = "force-static"

export async function GET() {
  const baseUrl = getBaseUrl()
  return NextResponse.redirect(`${baseUrl}/en/feed.xml`, 308)
}
