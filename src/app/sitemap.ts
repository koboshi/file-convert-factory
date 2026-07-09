import type { MetadataRoute } from "next"
import { getBaseUrl } from "@/lib/env"
import { routing } from "@/i18n/routing"
import { getAlternates } from "@/lib/hreflang"
import { TOOL_CATEGORIES } from "@/config/tools"
import { getAllPostsMeta } from "@/lib/blog"

/**
 * 强制在构建时静态生成 sitemap.xml
 */
export const dynamic = "force-static"

/**
 * 从默认语言的博客数据中提取 slug 和发布日期
 */
function getBlogRoutes(): Array<{
  path: string
  priority: number
  lastModified: Date
}> {
  const posts = getAllPostsMeta(routing.defaultLocale)

  return posts.map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.7,
    lastModified: new Date(post.date),
  }))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl()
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
