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
              <span className="text-zinc-700">·</span>
              <a
                href="https://github.com/koboshi/file-convert-factory"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="hover:text-zinc-200 transition-colors"
                aria-label="GitHub"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 inline-block"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://gitee.com/koboshi/file-convert-factory"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="hover:text-zinc-200 transition-colors"
                aria-label="Gitee"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 inline-block"
                >
                  <path d="M11.984 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12a12 12 0 0 0 12-12A12 12 0 0 0 12 0zm6.09 5.333c.328 0 .593.266.592.593v1.482a.594.594 0 0 1-.593.592H9.777c-.982 0-1.778.796-1.778 1.778v5.63c0 .327.266.592.593.592h5.63c.982 0 1.778-.796 1.778-1.778v-.296a.593.593 0 0 0-.592-.593h-4.15a.59.59 0 0 1-.592-.592v-1.482a.593.593 0 0 1 .593-.592h6.815c.327 0 .593.265.593.592v3.408a4 4 0 0 1-4 4H5.926a.593.593 0 0 1-.593-.593V9.778a4.444 4.444 0 0 1 4.445-4.444h8.296Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
