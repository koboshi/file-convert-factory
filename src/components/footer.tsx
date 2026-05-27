import Image from "next/image"
import { getTranslations, getLocale } from "next-intl/server"
import { Link } from "@/i18n/routing"

export default async function Footer() {
  const t = await getTranslations("footer")
  const locale = await getLocale()
  const year = new Date().getFullYear()

  return (
    <footer>
      <div className="gradient-line--subtle" />
      <div className="py-4 sm:py-5 bg-surface">
        <div className="px-4 sm:px-6 md:px-8">
          <div className="flex flex-col items-center sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2 text-center sm:text-left">
            {/* 左侧品牌信息 */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Image
                  src="/favicon.svg"
                  alt="File Convert Factory logo"
                  width={18}
                  height={18}
                  className="flex-shrink-0 opacity-50"
                />
                <span className="text-xs font-semibold text-zinc-400">
                  {t("appShortName")}
                </span>
              </div>
              <span className="text-zinc-700">|</span>
              <span className="text-2xs sm:text-xs text-zinc-400">
                {t("appDescription")}
              </span>
            </div>

            {/* 右侧版权与链接 */}
            <div className="flex items-center gap-2 text-2xs sm:text-xs text-zinc-400">
              <span>
                © {year} {t("appShortName")}
              </span>
              <span className="text-zinc-700">·</span>
              <Link
                href="/blog"
                className="hover:text-zinc-200 transition-colors"
              >
                {t("blog")}
              </Link>
              <span className="text-zinc-700">·</span>
              <Link
                href="/privacy"
                className="hover:text-zinc-200 transition-colors"
              >
                {t("privacy")}
              </Link>
              <span className="text-zinc-700">·</span>
              <Link
                href="/terms"
                className="hover:text-zinc-200 transition-colors"
              >
                {t("terms")}
              </Link>
              <span className="text-zinc-700">·</span>
              <a
                href={`/${locale}/feed.xml`}
                className="hover:text-zinc-200 transition-colors"
              >
                RSS
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
