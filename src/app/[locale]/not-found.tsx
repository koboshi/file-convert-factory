import type { Metadata } from "next"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/routing"

export const metadata: Metadata = {
  title: "Page Not Found | File Convert Factory",
  description:
    "The page you are looking for does not exist. Return to File Convert Factory for free HEIC image conversion.",
  robots: { index: false, follow: true },
}

export default function NotFoundPage() {
  const t = useTranslations("NotFoundPage")

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <h1 className="text-4xl font-bold text-zinc-200">{t("code")}</h1>
      <p className="text-zinc-400 text-sm">{t("description")}</p>
      <Link
        href="/"
        className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
      >
        {t("goHome")}
      </Link>
    </div>
  )
}
