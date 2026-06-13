import type { MetadataRoute } from "next"
import { getCloudflareContext } from "@opennextjs/cloudflare"
import { routing } from "@/i18n/routing"
import { getAlternates } from "@/lib/hreflang"
import { TOOL_CATEGORIES } from "@/config/tools"
import blogDataJson from "@/generated/blog-data.json"

/**
 * 强制在构建时静态生成 sitemap.xml
 */
export const dynamic = "force-static"

interface BlogDataEntry {
  slug: string
  date: string
}

/**
 * 从预编译的 blog-data.json 提取默认语言的博客文章 slug 和发布日期
 * 不依赖 fs，确保在 Cloudflare 构建环境中稳定可用
 */
function getBlogRoutes(): Array<{
  path: string
  priority: number
  lastModified: Date
}> {
  const blogData = blogDataJson as Record<string, BlogDataEntry>
  const defaultLocale = routing.defaultLocale
  const slugToDate = new Map<string, string>()

  for (const [key, post] of Object.entries(blogData)) {
    const [locale, slug] = key.split("/")
    if (locale === defaultLocale && !slugToDate.has(slug)) {
      slugToDate.set(slug, post.date)
    }
  }

  return Array.from(slugToDate.entries()).map(([slug, date]) => ({
    path: `/blog/${slug}`,
    priority: 0.7,
    lastModified: new Date(date),
  }))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  const locales = routing.locales

  // 从配置动态提取所有工具路由，确保新增工具自动进入 sitemap
  const toolRoutes: Array<{ path: string; priority: number }> =
    TOOL_CATEGORIES.flatMap((category) =>
      category.items.map((tool) => ({
        path: tool.href,
        priority: 0.9,
      }))
    )

  // 静态路由配置
  const staticRoutes: Array<{ path: string; priority: number }> = [
    { path: "/", priority: 1.0 },
    { path: "/blog", priority: 0.8 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
    ...toolRoutes,
  ]

  // 博客文章路由（从 blog-data.json 读取）
  const blogRoutes = getBlogRoutes()

  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${baseUrl}/${locale}${route.path}`,
        priority: route.priority,
        alternates: await getAlternates(route.path),
      })
    }

    for (const route of blogRoutes) {
      entries.push({
        url: `${baseUrl}/${locale}${route.path}`,
        lastModified: route.lastModified,
        priority: route.priority,
        alternates: await getAlternates(route.path),
      })
    }
  }

  return entries
}
