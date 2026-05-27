import { NextResponse } from "next/server"
import { getCloudflareContext } from "@opennextjs/cloudflare"

/**
 * 根路径 /feed.xml 重定向到默认语言的 RSS feed
 */
export const dynamic = "force-static"

export async function GET() {
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  return NextResponse.redirect(`${baseUrl}/en/feed.xml`, 308)
}
