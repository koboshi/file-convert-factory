"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/i18n/routing"

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Error(props: { error: Error & { digest?: string } }) {
  const t = useTranslations("Error")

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
