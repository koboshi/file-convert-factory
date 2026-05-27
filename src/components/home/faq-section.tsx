"use client"

import { useTranslations } from "next-intl"
export default function HomeFaq() {
  const t = useTranslations("home")

  const title = t("homeFaq.title")
  if (title === "home.homeFaq.title") return null

  const items = t.raw("homeFaq.items") as
    | Array<{ question: string; answer: string }>
    | undefined

  if (!Array.isArray(items) || items.length === 0) return null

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

      <div className="space-y-2">
        {items.map((item, index) => (
          <details
            key={index}
            className="group rounded-lg bg-elevated border border-divider overflow-hidden"
          >
            <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer list-none">
              <span className="text-sm font-medium text-zinc-100">
                {item.question}
              </span>
              <svg
                className="h-4 w-4 text-zinc-500 flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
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
