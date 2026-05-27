import { getTranslations, getLocale } from "next-intl/server"
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar"
import type { BlogPostMeta } from "@/lib/blog"
import { getAvatarFallbackColor } from "@/content/blog/_meta"

interface ArticleHeaderProps {
  post: BlogPostMeta
}

export default async function ArticleHeader({ post }: ArticleHeaderProps) {
  const t = await getTranslations("blog")
  const locale = await getLocale()
  const fallbackColor = getAvatarFallbackColor(post.author.name)
  const initial = post.author.name.charAt(0).toUpperCase()
  const avatarSrc =
    post.author.avatar === "/blog/authors/default-avatar.png"
      ? "https://img.file-convert-factory.org/default-avatar.jpg"
      : post.author.avatar

  return (
    <header>
      {/* 分类标签 - pill badge 样式，与列表页/筛选条一致 */}
      <span className="inline-flex items-center rounded-full bg-white/[0.03] border border-divider text-2xs font-bold text-dim px-2 py-0.5">
        {t(`categories.${post.category}`)}
      </span>

      {/* 标题 */}
      <h1 className="text-2xl sm:text-3xl font-bold text-zinc-100 tracking-tight mt-3">
        {post.title}
      </h1>

      {/* 作者 + 元信息 */}
      <div className="flex items-center gap-3 mt-4">
        {/* Avatar */}
        <Avatar className="h-7 w-7">
          {post.author.avatar && (
            <AvatarImage
              src={avatarSrc}
              alt={post.author.name}
              className="h-7 w-7 rounded-full object-cover border border-white/[0.08]"
            />
          )}
          <AvatarFallback
            className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold border border-white/[0.08] ${fallbackColor}`}
            delayMs={100}
          >
            {initial}
          </AvatarFallback>
        </Avatar>

        {/* 作者信息 */}
        <div className="flex flex-col">
          <span className="text-sm font-medium text-zinc-200 leading-none">
            {post.author.name}
          </span>
          <span className="text-xs text-zinc-500 leading-none mt-0.5">
            {post.author.title}
          </span>
        </div>

        {/* 分隔线 */}
        <div className="w-px h-4 bg-white/[0.08]" />

        {/* 日期 + 阅读时间 */}
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          <span className="text-zinc-700">·</span>
          <span>{t("readTime", { minutes: post.readingTime })}</span>
        </div>
      </div>
    </header>
  )
}

function formatDate(dateStr: string, locale: string): string {
  return new Date(dateStr).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
