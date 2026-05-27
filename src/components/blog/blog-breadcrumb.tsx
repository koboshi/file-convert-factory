import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/routing"

interface BlogBreadcrumbProps {
  category: string
  title: string
}

export default async function BlogBreadcrumb({
  category,
  title,
}: BlogBreadcrumbProps) {
  const t = await getTranslations("blog")

  return (
    <nav className="flex items-center gap-1.5 text-xs text-zinc-500">
      <Link href="/blog" className="hover:text-zinc-300 transition-colors">
        {t("title")}
      </Link>
      <span className="text-zinc-700">/</span>
      <Link
        href={`/blog?category=${category}`}
        className="hover:text-zinc-300 transition-colors"
      >
        {t(`categories.${category}`)}
      </Link>
      <span className="text-zinc-700">/</span>
      <span className="truncate max-w-[200px] sm:max-w-[300px]">{title}</span>
    </nav>
  )
}
