"use client"

import { useTranslations } from "next-intl"
// 内联 SVG 图标,通过 className 传入颜色
function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function ZapIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}

function BoltIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  )
}

type FeatureColor = "emerald" | "amber" | "blue"

interface FeatureConfig {
  key: "privacy" | "frictionless" | "speed"
  icon: React.ComponentType<{ className?: string }>
  color: FeatureColor
}

const colorStyles: Record<
  FeatureColor,
  { bg: string; border: string; text: string }
> = {
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-400",
  },
  amber: {
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    text: "text-amber-400",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    text: "text-blue-400",
  },
}

export default function Features() {
  const t = useTranslations("home.features")

  const features: FeatureConfig[] = [
    {
      key: "privacy",
      icon: ShieldIcon,
      color: "emerald",
    },
    {
      key: "frictionless",
      icon: ZapIcon,
      color: "amber",
    },
    {
      key: "speed",
      icon: BoltIcon,
      color: "blue",
    },
  ]

  return (
    <section className="mb-6 sm:mb-8">
      {/* section标题 */}
      <div className="mb-4">
        <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2.5">
          <div className="w-4 h-[1px] bg-faint" />
          {t("title")}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
        {features.map((feature) => {
          const style = colorStyles[feature.color]
          const Icon = feature.icon

          return (
            <div
              key={feature.key}
              className="group flex flex-col p-4 sm:p-5 rounded-xl bg-elevated border border-divider hover:bg-hover hover:border-divider-hover transition-all duration-base"
            >
              <div
                className={`h-9 w-9 rounded-lg ${style.bg} ${style.border} border flex items-center justify-center mb-3`}
              >
                <Icon className={style.text} />
              </div>
              <h3 className="text-sm font-semibold text-zinc-100 mb-1.5">
                {t(`${feature.key}.title`)}
              </h3>
              <p className="text-sm text-zinc-400/80 leading-relaxed">
                {t(`${feature.key}.description`)}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
