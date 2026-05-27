"use client"

import { useTranslations } from "next-intl"
import { TOOL_CATEGORIES } from "@/config/tools"

interface HowToStep {
  title: string
  description: string
}

interface HowToContent {
  heading: string
  steps: HowToStep[]
}

interface HowToProps {
  toolId: string
}

export default function HowTo({ toolId }: HowToProps) {
  const t = useTranslations("howTo")

  let howToContent: HowToContent | null = null

  for (const category of TOOL_CATEGORIES) {
    const tool = category.items.find((item) => item.id === toolId)
    if (tool && tool.howToKey) {
      const content = t.raw(`tools.${tool.howToKey}`)
      if (
        content &&
        typeof content === "object" &&
        "heading" in content &&
        "steps" in content
      ) {
        howToContent = content as HowToContent
        break
      }
    }
  }

  if (!howToContent) return null

  return (
    <section>
      <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">
        {howToContent.heading}
      </h2>
      <div className="max-w-2xl">
        {howToContent.steps.map((step, index) => (
          <div key={index} className="flex gap-3 mb-4 last:mb-0">
            <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-white/[0.04] border border-white/[0.06] text-xs font-semibold text-zinc-400 mt-0.5">
              {index + 1}
            </span>
            <div>
              <h3 className="text-sm font-medium text-zinc-300 leading-relaxed">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mt-0.5">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
