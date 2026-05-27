"use client"

import { useTranslations } from "next-intl"
export default function HowItWorks() {
  const t = useTranslations("home")

  const title = t("howItWorks.title")
  if (title === "home.howItWorks.title") return null

  const steps = t.raw("howItWorks.steps") as
    | Array<{ title: string; description: string }>
    | undefined

  if (!Array.isArray(steps) || steps.length === 0) return null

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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex gap-3.5 rounded-xl bg-elevated border border-divider p-4 hover:bg-hover hover:border-divider-hover transition-all duration-base"
          >
            <div className="flex-shrink-0">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-white/[0.04] border border-white/[0.06] text-xs font-bold text-zinc-400">
                {index + 1}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-zinc-100 mb-1">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
