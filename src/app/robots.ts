import type { MetadataRoute } from "next"
import { getCloudflareContext } from "@opennextjs/cloudflare"

/**
 * 动态生成 robots.txt
 * 使用 Next.js 15 原生 MetadataRoute.Robots 类型
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

  return {
    rules: [
      { userAgent: "GPTBot", allow: "/", disallow: ["/api/", "/*/demo/"] },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
        disallow: ["/api/", "/*/demo/"],
      },
      { userAgent: "ClaudeBot", allow: "/", disallow: ["/api/", "/*/demo/"] },
      {
        userAgent: "Anthropic-ai",
        allow: "/",
        disallow: ["/api/", "/*/demo/"],
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: ["/api/", "/*/demo/"],
      },
      { userAgent: "CCBot", allow: "/", disallow: ["/api/", "/*/demo/"] },
      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow: ["/api/", "/*/demo/"],
      },
      { userAgent: "cohere-ai", allow: "/", disallow: ["/api/", "/*/demo/"] },
      { userAgent: "Diffbot", allow: "/", disallow: ["/api/", "/*/demo/"] },
      { userAgent: "FacebookBot", allow: "/", disallow: ["/api/", "/*/demo/"] },
      { userAgent: "Amazonbot", allow: "/", disallow: ["/api/", "/*/demo/"] },
      {
        userAgent: "Applebot-Extended",
        allow: "/",
        disallow: ["/api/", "/*/demo/"],
      },
      { userAgent: "Bytespider", allow: "/", disallow: ["/api/", "/*/demo/"] },
      { userAgent: "*", allow: "/", disallow: ["/api/", "/*/demo/"] },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
