"use client"

import { useTranslations } from "next-intl"
import { TOOL_CATEGORIES } from "@/config/tools"

interface AboutContent {
  heading: string
  paragraphs: string[]
}

interface AboutProps {
  toolId: string
}

export default function About({ toolId }: AboutProps) {
  const t = useTranslations("about")

  let aboutContent: AboutContent | null = null

  for (const category of TOOL_CATEGORIES) {
    const tool = category.items.find((item) => item.id === toolId)
    if (tool && tool.aboutKey) {
      const content = t.raw(`tools.${tool.aboutKey}`)
      if (
        content &&
        typeof content === "object" &&
        "heading" in content &&
        "paragraphs" in content
      ) {
        aboutContent = content as AboutContent
        break
      }
    }
  }

  if (!aboutContent) return null

  return (
    <section className="mt-10">
      <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">
        {aboutContent.heading}
      </h2>
      <div className="space-y-3 max-w-2xl">
        {aboutContent.paragraphs.map((paragraph, index) => (
          <p key={index} className="text-sm text-zinc-400 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  )
}
