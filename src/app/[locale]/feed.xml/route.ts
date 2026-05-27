import RSS from "rss"
import { getCloudflareContext } from "@opennextjs/cloudflare"
import { getAllPosts } from "@/lib/blog"
import { getTranslations } from "next-intl/server"

/**
 * 强制在构建时静态生成 feed.xml
 * [locale]/layout.tsx 已定义 generateStaticParams，子路由会自动为每个 locale 生成静态文件
 */
export const dynamic = "force-static"

interface FeedRouteParams {
  params: Promise<{ locale: string }>
}

export async function GET(_request: Request, { params }: FeedRouteParams) {
  const { locale } = await params
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  const feedUrl = `${baseUrl}/${locale}/feed.xml`
  const blogUrl = `${baseUrl}/${locale}/blog`

  const posts = getAllPosts(locale)
  const tMeta = await getTranslations({
    locale,
    namespace: "metadata.blog.list",
  })

  const feed = new RSS({
    title: tMeta("title"),
    description: tMeta("description"),
    site_url: blogUrl,
    feed_url: feedUrl,
    language: locale,
    pubDate: new Date(),
    copyright: `© ${new Date().getFullYear()} File Convert Factory`,
    generator: "File Convert Factory",
    custom_namespaces: {
      atom: "http://www.w3.org/2005/Atom",
    },
  })

  for (const post of posts.slice(0, 30)) {
    const postUrl = `${blogUrl}/${post.slug}`
    feed.item({
      title: post.title,
      description: post.description || post.summary || "",
      url: postUrl,
      date: post.date,
      author: post.author.name,
      categories: post.tags,
    })
  }

  return new Response(feed.xml({ indent: true }), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  })
}
