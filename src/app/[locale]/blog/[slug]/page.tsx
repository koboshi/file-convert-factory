import type { Metadata } from "next"
import Image from "next/image"
import BlogBreadcrumb from "@/components/blog/blog-breadcrumb"
import ArticleHeader from "@/components/blog/article-header"
import ArticleSummary from "@/components/blog/article-summary"
import MdxContent from "@/components/blog/mdx-content"
import TableOfContents from "@/components/blog/table-of-contents"
import MoreBlogPosts from "@/components/blog/more-blog-posts"
import JsonLdScript from "@/components/jsonld-script"
import { buildGraph } from "@/lib/jsonld"

import { getPostBySlug, getAllPostsMeta, getRelatedPosts } from "@/lib/blog"
import { getCloudflareContext } from "@opennextjs/cloudflare"
import { getAlternates } from "@/lib/hreflang"
import { getCanonicalUrl } from "@/lib/canonical"
import { notFound } from "next/navigation"

/**
 * 解析博客封面图URL，避免与baseUrl重复拼接
 * 1. 空值时回退到 preview.jpg
 * 2. 容错修复 https// / http//（缺少冒号）
 * 3. 绝对URL直接返回
 * 4. 相对URL与baseUrl拼接，避免双斜杠
 */
function resolveImageUrl(
  coverImage: string | undefined,
  baseUrl: string
): string {
  if (!coverImage) return "https://img.file-convert-factory.org/preview.jpg"

  // 容错修复：处理 https// 或 http//（缺少冒号）
  const fixed = coverImage.replace(/^(https?)\/\//, "$1://")

  // 检查是否已是有效的绝对 URL
  if (/^https?:\/\//.test(fixed)) {
    return fixed
  }

  // 拼接 baseUrl 和相对路径，避免双斜杠
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl
  const normalizedPath = fixed.startsWith("/") ? fixed : `/${fixed}`
  return `${normalizedBase}${normalizedPath}`
}

interface BlogPostPageProps {
  params: Promise<{ slug: string; locale: string }>
}

export async function generateStaticParams() {
  const posts = getAllPostsMeta()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug, locale } = await params
  const post = getPostBySlug(slug, locale)

  if (!post) {
    return {
      title: "Not Found",
    }
  }

  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

  const ogTitle =
    post.title.length > 60 ? post.title.slice(0, 57) + "..." : post.title
  const ogImage = resolveImageUrl(post.coverImage, baseUrl)

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: await getCanonicalUrl(`/blog/${slug}`, locale),
      ...(await getAlternates(`/blog/${slug}`)),
      types: {
        "application/rss+xml": `${baseUrl}/${locale}/feed.xml`,
      },
    },
    openGraph: {
      title: ogTitle,
      description: post.description,
      url: `${baseUrl}/${locale}/blog/${slug}`,
      siteName: env.NEXT_PUBLIC_APP_FULL_NAME || "File Convert Factory",
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      locale,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: post.coverImage ? "summary_large_image" : "summary",
      title: ogTitle,
      description: post.description,
      images: [ogImage],
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug, locale } = await params
  const post = getPostBySlug(slug, locale)

  if (!post) {
    notFound()
  }

  const headings = post.headings
  const relatedPosts = getRelatedPosts(slug, post.category, locale, 3)
  const summary = post.summary || post.description

  // 构建 JSON-LD
  const { env } = await getCloudflareContext({ async: true })
  const baseUrl = env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  const siteUrl = `${baseUrl}/${locale}`
  const postUrl = `${siteUrl}/blog/${slug}`
  const blogUrl = `${siteUrl}/blog`
  const categoryUrl = `${blogUrl}?category=${post.category}`

  const blogPosting = {
    "@type": "BlogPosting" as const,
    headline: post.title,
    description: post.description,
    author: {
      "@type": "Person" as const,
      name: post.author.name,
      jobTitle: post.author.title,
    },
    datePublished: post.date,
    dateModified: post.date,
    url: postUrl,
    image: resolveImageUrl(post.coverImage, baseUrl),
    publisher: {
      "@type": "Organization" as const,
      name: env.NEXT_PUBLIC_APP_FULL_NAME || "File Convert Factory",
      logo: {
        "@type": "ImageObject" as const,
        url: `${baseUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage" as const,
      "@id": postUrl,
    },
  }

  const jsonLd = buildGraph(blogPosting, {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Blog",
        item: blogUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: post.category,
        item: categoryUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: postUrl,
      },
    ],
  })

  return (
    <>
      <JsonLdScript data={jsonLd} />
      <main className="flex-1 min-w-0">
        <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6">
          {/* 面包屑 */}
          <BlogBreadcrumb category={post.category} title={post.title} />

          {/* 文章头部 */}
          <div className="mt-4">
            <ArticleHeader post={post} />
          </div>

          {/* 封面图 */}
          {post.coverImage && (
            <div className="mt-6 max-w-3xl rounded-xl overflow-hidden border border-white/[0.06]">
              <Image
                src={post.coverImage}
                alt={post.title}
                width={1200}
                height={675}
                className="w-full aspect-video object-cover"
                priority
              />
            </div>
          )}

          {/* Summary */}
          <ArticleSummary summary={summary} />

          {/* 正文 + TOC + 推荐文章 */}
          <div className="flex gap-8 mt-8">
            <div className="flex-1 max-w-3xl min-w-0">
              <article>
                <MdxContent htmlContent={post.htmlContent} />
              </article>
              <MoreBlogPosts posts={relatedPosts} />
            </div>

            <TableOfContents headings={headings} />
          </div>
        </div>
      </main>
    </>
  )
}
