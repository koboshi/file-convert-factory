"use client"

import { useTranslations } from "next-intl"
function ImageIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  )
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  )
}

function DollarSignIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="12" x2="12" y1="2" y2="22" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )
}

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

interface ReasonConfig {
  key: "quality" | "install" | "free" | "focused"
  icon: React.ComponentType<{ className?: string }>
}

export default function WhyChoose() {
  const t = useTranslations("home.whyChoose")

  const reasons: ReasonConfig[] = [
    {
      key: "quality",
      icon: ImageIcon,
    },
    {
      key: "install",
      icon: DownloadIcon,
    },
    {
      key: "free",
      icon: DollarSignIcon,
    },
    {
      key: "focused",
      icon: EyeIcon,
    },
  ]

  return (
    <section>
      {/* gradient line */}
      <div>
        <div className="gradient-line--subtle my-6 sm:my-10" />
      </div>

      {/* title */}
      <div className="mb-6">
        <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2.5">
          <div className="w-4 h-[1px] bg-faint" />
          {t("title")}
        </h2>
      </div>

      {/* reasons grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {reasons.map((reason) => {
          const Icon = reason.icon

          return (
            <div
              key={reason.key}
              className="flex gap-3.5 rounded-xl bg-elevated border border-divider p-4 hover:bg-hover hover:border-divider-hover transition-all duration-base"
            >
              {/* icon */}
              <div className="h-9 w-9 rounded-lg border flex items-center justify-center flex-shrink-0 mt-0.5 text-zinc-400 bg-white/[0.04] border-divider">
                <Icon className="text-zinc-400" />
              </div>

              {/* text */}
              <div className="min-w-0 flex-1">
                <h3 className="text-xs sm:text-sm text-zinc-100 font-semibold mb-1">
                  {t(`${reason.key}.title`)}
                </h3>
                <p className="text-xs sm:text-xs text-zinc-400 leading-relaxed">
                  {t(`${reason.key}.description`)}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
