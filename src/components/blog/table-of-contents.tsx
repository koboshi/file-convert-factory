"use client"

import { useEffect, useState, useCallback } from "react"
import { useTranslations } from "next-intl"

interface TOCItem {
  id: string
  text: string
  level: number
}

interface TableOfContentsProps {
  headings: TOCItem[]
}

function getScrollContainer(): HTMLElement | null {
  return document.getElementById("main-scroll")
}

/**
 * 计算元素相对于滚动容器的偏移量
 */
function getOffsetTop(el: HTMLElement, container: HTMLElement): number {
  const elRect = el.getBoundingClientRect()
  const containerRect = container.getBoundingClientRect()
  return elRect.top - containerRect.top + container.scrollTop
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const t = useTranslations("blog")
  const [activeId, setActiveId] = useState<string>("")

  const handleScroll = useCallback(() => {
    const scrollContainer = getScrollContainer()
    if (!scrollContainer) return

    const headingElements = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean) as HTMLElement[]

    if (headingElements.length === 0) return

    const scrollY = scrollContainer.scrollTop + 120

    for (let i = headingElements.length - 1; i >= 0; i--) {
      const el = headingElements[i]
      const elTop = getOffsetTop(el, scrollContainer)
      if (elTop <= scrollY) {
        setActiveId(el.id)
        return
      }
    }

    setActiveId(headingElements[0]?.id || "")
  }, [headings])

  useEffect(() => {
    const scrollContainer = getScrollContainer()
    if (!scrollContainer) return

    scrollContainer.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => scrollContainer.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault()
      const el = document.getElementById(id)
      const scrollContainer = getScrollContainer()
      if (!el || !scrollContainer) return

      const offset = 100
      const elTop = getOffsetTop(el, scrollContainer)
      scrollContainer.scrollTo({ top: elTop - offset, behavior: "smooth" })
    },
    []
  )

  if (headings.length === 0) return null

  return (
    <aside className="hidden lg:block w-[200px] flex-shrink-0">
      <nav className="sticky top-20">
        <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">
          {t("tocTitle")}
        </h2>
        <ul className="space-y-0.5">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={(e) => handleClick(e, heading.id)}
                className={`block text-xs py-1 border-l transition-all duration-base ${
                  heading.level === 3 ? "pl-5" : "pl-3"
                } ${
                  activeId === heading.id
                    ? "text-zinc-100 border-l-2 border-blue-400"
                    : "text-zinc-500 border-zinc-700 hover:text-zinc-300"
                }`}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
