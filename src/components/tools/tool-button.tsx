"use client"

import { Button } from "@heroui/react"
import type { ButtonProps } from "@heroui/react"

interface ToolButtonProps extends Omit<ButtonProps, "variant" | "className"> {
  variant:
    | "action"
    | "primary"
    | "danger"
    | "subtle"
    | "cancel"
    | "confirmDanger"
  accentColor?:
    | "amber"
    | "emerald"
    | "cyan"
    | "blue"
    | "rose"
    | "violet"
    | "orange"
    | "teal"
    | "fuchsia"
    | "indigo"
    | "lime"
    | "sky"
    | "red"
    | "yellow"
    | "purple"
    | "pink"
    | "coral"
    | "mint"
    | "lavender"
    | "ocean"
    | "plum"
  className?: string
}

const baseVariantStyles: Record<ToolButtonProps["variant"], string> = {
  action:
    "gap-1.5 bg-white/[0.05] text-zinc-200 border border-white/[0.1] hover:bg-white/[0.08] hover:border-white/20 hover:text-white transition-all duration-base shadow-[0_0_16px_rgba(255,255,255,0.02)] leading-none",

  primary:
    "gap-1.5 text-zinc-950 font-semibold border-0 hover:-translate-y-px transition-all duration-base leading-none",

  danger:
    "gap-1.5 bg-transparent text-zinc-300 border border-rose-500/25 hover:bg-rose-500/10 hover:text-white hover:border-rose-500/35 transition-all duration-base leading-none",

  subtle:
    "gap-1.5 bg-transparent text-zinc-400 hover:text-zinc-300 hover:bg-white/[0.03] transition-all duration-base leading-none",

  cancel:
    "flex-1 bg-transparent text-zinc-400 border border-white/[0.08] hover:text-zinc-200 hover:border-white/15 hover:bg-white/[0.04] transition-all duration-base leading-none",

  confirmDanger:
    "flex-1 bg-rose-500 text-white font-medium border-0 hover:bg-rose-400 transition-all duration-base leading-none",
}

const accentPrimaryMap = {
  amber: "bg-amber-400 hover:bg-amber-300",
  emerald: "bg-emerald-400 hover:bg-emerald-300",
  cyan: "bg-cyan-400 hover:bg-cyan-300",
  blue: "bg-blue-400 hover:bg-blue-300",
  rose: "bg-rose-400 hover:bg-rose-300",
  violet: "bg-violet-400 hover:bg-violet-300",
  orange: "bg-orange-400 hover:bg-orange-300",
  teal: "bg-teal-400 hover:bg-teal-300",
  fuchsia: "bg-fuchsia-400 hover:bg-fuchsia-300",
  indigo: "bg-indigo-400 hover:bg-indigo-300",
  lime: "bg-lime-400 hover:bg-lime-300",
  sky: "bg-sky-400 hover:bg-sky-300",
  red: "bg-red-400 hover:bg-red-300",
  yellow: "bg-yellow-400 hover:bg-yellow-300",
  purple: "bg-purple-400 hover:bg-purple-300",
  pink: "bg-pink-400 hover:bg-pink-300",
  coral: "bg-coral-400 hover:bg-coral-300",
  mint: "bg-mint-400 hover:bg-mint-300",
  lavender: "bg-lavender-400 hover:bg-lavender-300",
  ocean: "bg-ocean-400 hover:bg-ocean-300",
  plum: "bg-plum-400 hover:bg-plum-300",
}

function getVariantStyle(
  variant: ToolButtonProps["variant"],
  accentColor?: ToolButtonProps["accentColor"],
  className?: string
) {
  const base = baseVariantStyles[variant]
  let style = base
  if (variant === "primary" && accentColor) {
    style = `${base} ${accentPrimaryMap[accentColor]}`
  } else if (variant === "primary") {
    style = `${base} bg-amber-400 hover:bg-amber-300`
  }
  if (className) {
    style = `${style} ${className}`
  }
  return style
}

/**
 * Tool page dedicated button - encapsulates 6 preset visual variants
 *
 * @example
 * <ToolButton variant="primary" onPress={handleConvert}>
 *   <RotateCcw className="w-4 h-4" /> Convert
 * </ToolButton>
 */
export default function ToolButton({
  variant,
  accentColor,
  className,
  children,
  ...props
}: ToolButtonProps) {
  return (
    <Button
      variant="ghost"
      className={getVariantStyle(variant, accentColor, className)}
      {...props}
    >
      {children}
    </Button>
  )
}
