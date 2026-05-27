import { getTranslations } from "next-intl/server"

interface ArticleSummaryProps {
  summary: string
}

export default async function ArticleSummary({ summary }: ArticleSummaryProps) {
  const t = await getTranslations("blog")

  return (
    <div className="mt-6 max-w-3xl rounded-xl border border-divider bg-elevated border-l-2 border-l-blue-400 p-4 sm:p-5">
      <span className="text-base font-bold text-blue-400 uppercase tracking-widest">
        {t("tldrLabel")}
      </span>
      <p className="text-base text-zinc-300 leading-[1.7] mt-2">{summary}</p>
    </div>
  )
}
