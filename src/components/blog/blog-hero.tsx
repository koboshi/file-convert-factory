import { getTranslations } from "next-intl/server"

export default async function BlogHero() {
  const t = await getTranslations("blog")

  return (
    <section>
      <h1 className="text-2xl sm:text-3xl font-bold text-zinc-100 tracking-tight">
        {t("title")}
      </h1>
      <p className="text-sm text-zinc-400 leading-relaxed max-w-xl mt-2">
        {t("subtitle")}
      </p>
      <div className="gradient-line--subtle mt-5" />
    </section>
  )
}
