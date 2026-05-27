import { Suspense } from "react"
import { getTranslations } from "next-intl/server"
import { getCloudflareContext } from "@opennextjs/cloudflare"
import { getAlternates } from "@/lib/hreflang"
import type { Metadata } from "next"
import CategoryFilter from "@/components/blog/category-filter"
import FeaturedPost from "@/components/blog/featured-post"
import PostGrid from "@/components/blog/post-grid"
import JsonLdScript from "@/components/jsonld-script"
import { buildGraph } from "@/lib/jsonld"
import {
  getAllPostsMeta,
  getCategoriesFromPosts,
  getFeaturedPost,
  filterPostsByCategory,
} from "@/lib/blog"

import { getCanonicalUrl } from "@/lib/canonical"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  const t = await getTranslations({
    locale,
    namespace: "metadata.blog.list",
  })

  const name = env.NEXT_PUBLIC_APP_FULL_NAME || "File Convert Factory"

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: await getCanonicalUrl("/blog", locale),
      ...(await getAlternates("/blog")),
      types: {
        "application/rss+xml": `${baseUrl}/${locale}/feed.xml`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `${baseUrl}/${locale}/blog`,
      siteName: name,
      type: "website",
      locale,
      images: [
        {
          url: "https://img.file-convert-factory.org/preview.jpg",
          width: 1200,
          height: 630,
          alt: name,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: t("title"),
      description: t("description"),
      images: ["https://img.file-convert-factory.org/preview.jpg"],
    },
  }
}

interface BlogPageProps {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ category?: string }>
}

export default async function BlogPage({
  params,
  searchParams,
}: BlogPageProps) {
  const { locale } = await params
  const { category: activeCategory = "all" } = await searchParams
  const t = await getTranslations("blog")

  const allPosts = getAllPostsMeta(locale)
  const categories = getCategoriesFromPosts(allPosts)
  const featuredPost = getFeaturedPost(allPosts)

  // 筛选后的文章（排除 Featured）
  const filteredPosts = filterPostsByCategory(allPosts, activeCategory)
  const gridPosts =
    activeCategory === "all" && featuredPost
      ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
      : filteredPosts

  // 构建 JSON-LD
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  const blogUrl = `${baseUrl}/${locale}/blog`
  const tMeta = await getTranslations({
    locale,
    namespace: "metadata.blog.list",
  })

  const jsonLd = buildGraph(
    {
      "@type": "Blog",
      name: tMeta("title"),
      description: tMeta("description"),
      url: blogUrl,
    },
    {
      "@type": "ItemList",
      itemListElement: allPosts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: `${baseUrl}/${locale}/blog/${post.slug}`,
      })),
    }
  )

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <main className="flex-1 min-w-0">
        <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6">
          <h1 className="sr-only">{t("pageTitle")}</h1>

          {/* Featured 文章（始终展示） */}
          {featuredPost && <FeaturedPost post={featuredPost} locale={locale} />}

          <Suspense fallback={null}>
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              locale={locale}
            />
          </Suspense>

          {/* 文章网格 */}
          <div className="mt-6">
            <PostGrid posts={gridPosts} locale={locale} />
          </div>
        </div>
      </main>
    </>
  )
}
