"use client"

import { useTranslations } from "next-intl"
export default function FormatComparison() {
  const t = useTranslations("home")

  const title = t("formatComparison.title")
  if (title === "home.formatComparison.title") return null

  const summary = t("formatComparison.summary")
  if (summary === "home.formatComparison.summary") return null

  const table = t.raw("formatComparison.table") as
    | { headers: string[]; rows: string[][] }
    | undefined

  if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows))
    return null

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

      <div>
        <div className="overflow-x-auto rounded-xl bg-elevated border border-divider">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {table.headers.map((header, i) => (
                  <th
                    key={i}
                    className="text-left py-3 px-4 text-xs font-semibold text-zinc-300 uppercase tracking-wider"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-b border-white/[0.04] last:border-0"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={`py-3 px-4 ${cellIndex === 0 ? "text-zinc-100 font-medium" : "text-zinc-400"}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-zinc-400 leading-relaxed mt-4 max-w-3xl">
          {summary}
        </p>
      </div>
    </section>
  )
}
