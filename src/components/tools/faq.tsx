"use client"

import { useTranslations } from "next-intl"
import { ChevronDown } from "lucide-react"
import { TOOL_CATEGORIES } from "@/config/tools"

interface FaqItem {
  question: string
  answer: string
}

interface FAQProps {
  toolId: string
}

export default function FAQ({ toolId }: FAQProps) {
  const t = useTranslations("faq")

  let faqList: FaqItem[] | null = null

  for (const category of TOOL_CATEGORIES) {
    const tool = category.items.find((item) => item.id === toolId)
    if (tool && tool.faqKey) {
      const items = t.raw(`tools.${tool.faqKey}`)
      if (Array.isArray(items) && items.length > 0) {
        faqList = items as FaqItem[]
        break
      }
    }
  }

  if (!faqList) return null

  return (
    <section className="mt-10">
      <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">
        {t("title")}
      </h2>
      <div className="space-y-2 max-w-2xl">
        {faqList.map((item, index) => (
          <details
            key={index}
            className="group rounded-lg bg-elevated border border-divider overflow-hidden"
          >
            <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer list-none">
              <span className="text-sm font-medium text-zinc-100">
                {item.question}
              </span>
              <ChevronDown className="h-4 w-4 text-zinc-500 flex-shrink-0 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="px-4 pb-4">
              <p className="text-sm text-zinc-400 leading-relaxed">
                {item.answer}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
