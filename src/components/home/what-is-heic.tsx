"use client"

import { useTranslations } from "next-intl"
export default function WhatIsHeic() {
  const t = useTranslations("home")

  const title = t("whatIsHeic.title")
  if (title === "home.whatIsHeic.title") return null

  const p1 = t("whatIsHeic.paragraph1")
  if (p1 === "home.whatIsHeic.paragraph1") return null

  const p2 = t("whatIsHeic.paragraph2")
  if (p2 === "home.whatIsHeic.paragraph2") return null

  const p3 = t("whatIsHeic.paragraph3")
  if (p3 === "home.whatIsHeic.paragraph3") return null

  return (
    <section>
      <div>
        <div className="gradient-line--subtle my-6 sm:my-10" />
      </div>

      <div className="mb-6">
        <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2.5">
          <div className="w-4 h-[1px] bg-faint" />
          {title}
        </h2>
      </div>

      <div className="max-w-3xl space-y-4">
        <p className="text-sm text-zinc-400 leading-relaxed">{p1}</p>
        <p className="text-sm text-zinc-400 leading-relaxed">{p2}</p>
        <p className="text-sm text-zinc-400 leading-relaxed">{p3}</p>
      </div>
    </section>
  )
}
